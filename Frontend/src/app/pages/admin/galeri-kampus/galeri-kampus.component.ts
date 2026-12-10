import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  FormGaleriKampusComponent,
  GaleriKampusFormData,
} from '../../../components/modals/form-galeri-kampus/form-galeri-kampus.component';

import {
  GaleriKampus,
  GaleriKampusService,
  GaleriKampusPayload,
  KategoriGaleri,
} from '../../../services/galeri-kampus.service';

@Component({
  selector: 'app-galeri-kampus-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FormGaleriKampusComponent,
  ],
  templateUrl: './galeri-kampus.component.html',
  styleUrl: './galeri-kampus.component.css',
})
export class GaleriKampusComponent implements OnInit {

  // Data galeri yang diambil dari backend
  data: GaleriKampus[] = [];

  // Pencarian dan filter kategori
  searchTerm = '';
  selectedKategori = '';

  kategoriList: KategoriGaleri[] = [
    'Perkuliahan',
    'Praktikum',
    'Kegiatan',
    'Lingkungan',
  ];

  // Pengaturan modal
  showModal = false;
  modalMode: 'tambah' | 'edit' = 'tambah';
  submitting = false;

  // Status halaman
  loading = false;
  deletingId: number | null = null;
  errorMessage = '';
  successMessage = '';

  // Form galeri
  form: GaleriKampusFormData = this.emptyForm();

  constructor(
    private galeriService: GaleriKampusService
  ) {}

  // Dijalankan ketika halaman dibuka
  ngOnInit(): void {
    this.loadData();
  }

  // Membuat form kosong
  private emptyForm(): GaleriKampusFormData {
    return {
      kategori: '',
      judul: '',
      deskripsi: '',
      foto: '',
      file: null,
      fileName: '',
    };
  }

  // Filter pencarian dan kategori
  get filteredData(): GaleriKampus[] {

    const keyword = this.searchTerm.toLowerCase().trim();

    return this.data.filter((item) => {

      const cocokKategori =
        !this.selectedKategori ||
        item.kategori === this.selectedKategori;

      const cocokPencarian =
        !keyword ||
        item.judul.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword);

      return cocokKategori && cocokPencarian;
    });
  }

  // ==========================================
  // MENGAMBIL DATA DARI BACKEND
  // GET /api/galeri
  // ==========================================

  loadData(): void {

    this.loading = true;
    this.errorMessage = '';

    this.galeriService.getAll().subscribe({

      next: (response) => {

        this.data = response || [];
        this.loading = false;

      },

      error: (err) => {

        this.loading = false;

        this.errorMessage =
          err?.error?.message ||
          'Gagal mengambil data galeri dari server.';

        console.error('Gagal mengambil Galeri:', err);

      },

    });
  }

  // ==========================================
  // MEMBUKA MODAL TAMBAH
  // ==========================================

  openAddModal(): void {

    this.modalMode = 'tambah';
    this.form = this.emptyForm();

    this.errorMessage = '';
    this.showModal = true;

  }

  // ==========================================
  // MEMBUKA MODAL EDIT
  // ==========================================

  openEditModal(item: GaleriKampus): void {

    this.modalMode = 'edit';

    this.form = {
      id_galeri: item.id_galeri,
      kategori: item.kategori,
      judul: item.judul,
      deskripsi: item.deskripsi,
      foto: item.foto,
      file: null,
      fileName: '',
    };

    this.errorMessage = '';
    this.showModal = true;

  }

  // ==========================================
  // MENUTUP MODAL
  // ==========================================

  closeModal(): void {

    if (this.submitting) {
      return;
    }

    this.showModal = false;
    this.form = this.emptyForm();

  }

  // ==========================================
  // MENYIMPAN FORM GALERI
  // ==========================================

  onSubmitForm(formData: GaleriKampusFormData): void {

    if (this.submitting) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.submitting = true;

    // Upload foto terlebih dahulu apabila ada foto baru
    if (formData.file) {

      this.galeriService
        .uploadFoto(formData.file, formData.judul)
        .subscribe({

          next: (response) => {

            if (!response.url) {

              this.submitting = false;

              this.errorMessage =
                'Upload foto tidak menghasilkan URL.';

              return;
            }

            // Setelah upload berhasil, simpan informasi galeri
            this.saveRecord(formData, response.url);

          },

          error: (err) => {

            this.submitting = false;

            this.errorMessage =
              err?.error?.message ||
              'Gagal mengunggah foto galeri.';

            console.error('Upload foto gagal:', err);

          },

        });

      return;
    }

    // Edit tanpa mengganti foto
    if (this.modalMode === 'edit' && formData.foto) {

      this.saveRecord(formData, formData.foto);

      return;
    }

    this.submitting = false;
    this.errorMessage = 'Foto galeri wajib dipilih.';

  }

  // ==========================================
  // MENYIMPAN DATA KE DATABASE
  // POST /api/galeri
  // PUT /api/galeri/{id}
  // ==========================================

  private saveRecord(
    formData: GaleriKampusFormData,
    fotoUrl: string
  ): void {

    const payload: GaleriKampusPayload = {
      judul: formData.judul.trim(),
      deskripsi: formData.deskripsi.trim(),
      kategori: formData.kategori as KategoriGaleri,
      foto: fotoUrl,
    };

    const isEdit =
      this.modalMode === 'edit' &&
      formData.id_galeri !== undefined;

    const request = isEdit
      ? this.galeriService.update(formData.id_galeri!, payload)
      : this.galeriService.create(payload);

    request.subscribe({

      next: () => {

        this.submitting = false;

        this.successMessage = isEdit
          ? 'Data galeri berhasil diperbarui.'
          : 'Galeri berhasil ditambahkan.';

        this.showModal = false;
        this.form = this.emptyForm();

        // Memuat ulang data setelah berhasil disimpan
        this.loadData();

      },

      error: (err) => {

        this.submitting = false;

        this.errorMessage =
          err?.error?.message ||
          'Gagal menyimpan data galeri.';

        console.error('Simpan Galeri gagal:', err);

      },

    });

  }

  // ==========================================
  // MENGHAPUS DATA GALERI
  // DELETE /api/galeri/{id}
  // ==========================================

  deleteGaleri(item: GaleriKampus): void {

    const yakin = window.confirm(
      `Apakah kamu yakin ingin menghapus "${item.judul}"?`
    );

    if (!yakin) {
      return;
    }

    this.deletingId = item.id_galeri;
    this.errorMessage = '';

    this.galeriService.delete(item.id_galeri).subscribe({

      next: () => {

        this.deletingId = null;

        this.successMessage =
          'Data galeri berhasil dihapus.';

        this.loadData();

      },

      error: (err) => {

        this.deletingId = null;

        this.errorMessage =
          err?.error?.message ||
          'Gagal menghapus data galeri.';

        console.error('Hapus Galeri gagal:', err);

      },

    });

  }

  // ==========================================
  // MENGAMBIL URL FOTO
  // ==========================================

  getFotoUrl(foto: string): string {
    return this.galeriService.getFotoUrl(foto);
  }

  // Mengambil nama file foto
  getFileName(foto: string): string {
    return foto?.split('/').pop() || '';
  }

}
