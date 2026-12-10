import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  FormPrestasiComponent,
  PrestasiFormData,
} from '../../../components/modals/form-prestasi/form-prestasi.component';

import {
  PrestasiKampus,
  PrestasiKampusService,
  PrestasiKampusPayload,
} from '../../../services/prestasi.service';

@Component({
  selector: 'app-prestasi-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FormPrestasiComponent,
  ],
  templateUrl: './prestasi.component.html',
  styleUrl: './prestasi.component.css',
})
export class PrestasiComponent implements OnInit {

  // Data prestasi dari backend
  data: PrestasiKampus[] = [];

  // Pencarian
  searchTerm = '';
  selectedTahun = '';

  // Daftar tahun yang tersedia
  get tahunList(): number[] {
    return [...new Set(this.data.map(item => item.tahun))]
      .sort((a, b) => b - a);
  }

  // Pengaturan modal
  showModal = false;
  modalMode: 'tambah' | 'edit' = 'tambah';
  submitting = false;

  // ID data yang sedang diedit
  editingId: number | null = null;

  // Status halaman
  loading = false;
  deletingId: number | null = null;
  errorMessage = '';
  successMessage = '';

  // Form prestasi
  form: PrestasiFormData = this.emptyForm();

  constructor(
    private prestasiService: PrestasiKampusService
  ) {}

  // Dijalankan ketika halaman dibuka
  ngOnInit(): void {
    this.loadData();
  }

  // ==========================================
  // FORM KOSONG
  // ==========================================

  private emptyForm(): PrestasiFormData {
    return {
      tahun: new Date().getFullYear(),
      judul: '',
      keterangan: '',
      foto: '',
      file: null,
      fileName: '',
    };
  }

  // ==========================================
  // FILTER PENCARIAN DAN TAHUN
  // ==========================================

  get filteredData(): PrestasiKampus[] {

    const keyword = this.searchTerm.toLowerCase().trim();

    return this.data.filter((item) => {

      const cocokTahun =
        !this.selectedTahun ||
        item.tahun.toString() === this.selectedTahun;

      const cocokPencarian =
        !keyword ||
        item.judul.toLowerCase().includes(keyword) ||
        (item.keterangan || '').toLowerCase().includes(keyword);

      return cocokTahun && cocokPencarian;
    });
  }

  // ==========================================
  // MENGAMBIL DATA DARI BACKEND
  // GET /api/prestasi
  // ==========================================

  loadData(): void {

    this.loading = true;
    this.errorMessage = '';

    this.prestasiService.getAll().subscribe({

      next: (response) => {

        this.data = response || [];
        this.loading = false;

      },

      error: (err) => {

        this.loading = false;

        this.errorMessage =
          err?.error?.message ||
          'Gagal mengambil data prestasi dari server.';

        console.error('Gagal mengambil Prestasi:', err);

      },

    });
  }

  // ==========================================
  // MEMBUKA MODAL TAMBAH
  // ==========================================

  openAddModal(): void {

    this.modalMode = 'tambah';
    this.editingId = null;

    this.form = this.emptyForm();

    this.errorMessage = '';
    this.successMessage = '';
    this.showModal = true;

  }

  // ==========================================
  // MEMBUKA MODAL EDIT
  // ==========================================

  openEditModal(item: PrestasiKampus): void {

    this.modalMode = 'edit';
    this.editingId = item.id_prestasi;

    this.form = {
      id_prestasi: item.id_prestasi,
      tahun: item.tahun,
      judul: item.judul,
      keterangan: item.keterangan || '',
      foto: item.foto,
      file: null,
      fileName: '',
    };

    this.errorMessage = '';
    this.successMessage = '';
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
    this.editingId = null;
    this.form = this.emptyForm();

  }

  // ==========================================
  // MENYIMPAN FORM PRESTASI
  // ==========================================

  onSubmitForm(formData: PrestasiFormData): void {

    if (this.submitting) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    // Validasi ID saat edit
    const isEdit = this.modalMode === 'edit';

    if (isEdit && this.editingId === null) {

      this.errorMessage =
        'ID prestasi tidak ditemukan. Silakan buka ulang form edit.';

      return;
    }

    // Validasi tahun
    const tahun = Number(formData.tahun);

    if (
      !Number.isInteger(tahun) ||
      tahun < 1900 ||
      tahun > 2100
    ) {

      this.errorMessage = 'Tahun prestasi tidak valid.';
      return;
    }

    // Upload foto jika memilih foto baru
    if (formData.file) {

      this.submitting = true;

      this.prestasiService
        .uploadFoto(formData.file, formData.judul)
        .subscribe({

          next: (response) => {

            if (!response.url) {

              this.submitting = false;

              this.errorMessage =
                'Upload foto tidak menghasilkan URL.';

              return;
            }

            // Simpan data setelah foto berhasil diunggah
            this.saveRecord(formData, response.url);

          },

          error: (err) => {

            this.submitting = false;

            this.errorMessage =
              err?.error?.message ||
              'Gagal mengunggah foto prestasi.';

            console.error('Upload foto prestasi gagal:', err);

          },

        });

      return;
    }

    // Edit tanpa mengganti foto
    if (isEdit && formData.foto) {

      this.submitting = true;
      this.saveRecord(formData, formData.foto);

      return;
    }

    // Foto wajib untuk data baru
    this.errorMessage = 'Foto prestasi wajib dipilih.';

  }

  // ==========================================
  // MENYIMPAN DATA KE DATABASE
  // POST /api/prestasi
  // PUT /api/prestasi/{id}
  // ==========================================

  private saveRecord(
    formData: PrestasiFormData,
    fotoUrl: string
  ): void {

    const payload: PrestasiKampusPayload = {
      tahun: Number(formData.tahun),
      judul: formData.judul.trim(),
      keterangan: formData.keterangan?.trim() || '',
      foto: fotoUrl,
    };

    const isEdit = this.modalMode === 'edit';

    if (isEdit && this.editingId === null) {

      this.submitting = false;
      this.errorMessage = 'ID prestasi tidak ditemukan.';
      return;
    }

    const request = isEdit
      ? this.prestasiService.update(this.editingId!, payload)
      : this.prestasiService.create(payload);

    request.subscribe({

      next: () => {

        this.submitting = false;

        this.successMessage = isEdit
          ? 'Data prestasi berhasil diperbarui.'
          : 'Prestasi berhasil ditambahkan.';

        this.showModal = false;
        this.editingId = null;
        this.form = this.emptyForm();

        // Memuat ulang data setelah penyimpanan
        this.loadData();

      },

      error: (err) => {

        this.submitting = false;

        this.errorMessage =
          err?.error?.message ||
          'Gagal menyimpan data prestasi.';

        console.error('Simpan Prestasi gagal:', err);

      },

    });

  }

  // ==========================================
  // MENGHAPUS DATA PRESTASI
  // DELETE /api/prestasi/{id}
  // ==========================================

  deletePrestasi(item: PrestasiKampus): void {

    const yakin = window.confirm(
      `Apakah kamu yakin ingin menghapus prestasi "${item.judul}"?`
    );

    if (!yakin) {
      return;
    }

    this.deletingId = item.id_prestasi;
    this.errorMessage = '';

    this.prestasiService.delete(item.id_prestasi).subscribe({

      next: () => {

        this.deletingId = null;

        this.successMessage =
          'Data prestasi berhasil dihapus.';

        this.loadData();

      },

      error: (err) => {

        this.deletingId = null;

        this.errorMessage =
          err?.error?.message ||
          'Gagal menghapus data prestasi.';

        console.error('Hapus Prestasi gagal:', err);

      },

    });

  }

  // ==========================================
  // MENGAMBIL URL FOTO
  // ==========================================

  getFotoUrl(foto: string): string {
    return this.prestasiService.getFotoUrl(foto);
  }

}
