import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  KeunggulanKampus,
  KeunggulanKampusService,
  KeunggulanKampusPayload,
} from '../../../services/keunggulan-kampus.service';

@Component({
  selector: 'app-keunggulan-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ],
  templateUrl: './keunggulan.component.html',
  styleUrl: './keunggulan.component.css',
})
export class KeunggulanComponent implements OnInit {

  // Data keunggulan dari backend
  data: KeunggulanKampus[] = [];

  // Pencarian
  searchTerm = '';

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

  // Form keunggulan
  form: KeunggulanKampusPayload = this.emptyForm();

  constructor(
    private keunggulanService: KeunggulanKampusService
  ) {}

  // Dijalankan ketika halaman dibuka
  ngOnInit(): void {
    this.loadData();
  }

  // Membuat form kosong
  private emptyForm(): KeunggulanKampusPayload {
    return {
      judul: '',
      deskripsi: '',
    };
  }

  // Filter pencarian
  get filteredData(): KeunggulanKampus[] {

    const keyword = this.searchTerm.toLowerCase().trim();

    return this.data.filter((item) => {

      return (
        !keyword ||
        item.judul.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword)
      );

    });
  }

  // ==========================================
  // MENGAMBIL DATA DARI BACKEND
  // GET /api/keunggulan
  // ==========================================

  loadData(): void {

    this.loading = true;
    this.errorMessage = '';

    this.keunggulanService.getAll().subscribe({

      next: (response) => {

        this.data = response || [];
        this.loading = false;

      },

      error: (err) => {

        this.loading = false;

        this.errorMessage =
          err?.error?.message ||
          'Gagal mengambil data keunggulan dari server.';

        console.error('Gagal mengambil Keunggulan:', err);

      },

    });
  }

  // ==========================================
  // MEMBUKA MODAL TAMBAH
  // ==========================================

  openAddModal(): void {

    this.modalMode = 'tambah';

    // Mengosongkan ID ketika menambah data
    this.editingId = null;

    this.form = this.emptyForm();

    this.errorMessage = '';
    this.successMessage = '';
    this.showModal = true;

  }

  // ==========================================
  // MEMBUKA MODAL EDIT
  // ==========================================

  openEditModal(item: KeunggulanKampus): void {

    this.modalMode = 'edit';

    // Mengambil ID dari data yang dipilih
    this.editingId = item.id_keunggulan;

    this.form = {
      judul: item.judul,
      deskripsi: item.deskripsi,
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
    this.errorMessage = '';

  }

  // ==========================================
  // MENYIMPAN FORM KEUNGGULAN
  // ==========================================

  onSubmitForm(): void {

    if (this.submitting) {
      return;
    }

    const payload: KeunggulanKampusPayload = {
      judul: this.form.judul.trim(),
      deskripsi: this.form.deskripsi.trim(),
    };

    // Validasi form
    if (!payload.judul || !payload.deskripsi) {

      this.errorMessage =
        'Judul dan deskripsi keunggulan wajib diisi.';

      return;
    }

    if (payload.judul.length > 150) {

      this.errorMessage =
        'Judul maksimal 150 karakter.';

      return;
    }

    // Memastikan ID tersedia ketika edit
    const isEdit = this.modalMode === 'edit';

    if (isEdit && this.editingId === null) {

      this.errorMessage =
        'ID keunggulan tidak ditemukan. Silakan buka ulang form edit.';

      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.submitting = true;

    // Menentukan tambah atau edit
    const request = isEdit
      ? this.keunggulanService.update(
        this.editingId!,
        payload
      )
      : this.keunggulanService.create(payload);

    request.subscribe({

      next: () => {

        this.submitting = false;

        this.successMessage = isEdit
          ? 'Data keunggulan berhasil diperbarui.'
          : 'Keunggulan berhasil ditambahkan.';

        this.showModal = false;
        this.editingId = null;
        this.form = this.emptyForm();

        // Memuat ulang data setelah berhasil disimpan
        this.loadData();

      },

      error: (err) => {

        this.submitting = false;

        this.errorMessage =
          err?.error?.message ||
          'Gagal menyimpan data keunggulan.';

        console.error('Simpan Keunggulan gagal:', err);

      },

    });

  }

  // ==========================================
  // MENGHAPUS DATA KEUNGGULAN
  // DELETE /api/keunggulan/{id}
  // ==========================================

  deleteKeunggulan(item: KeunggulanKampus): void {

    const yakin = window.confirm(
      `Apakah kamu yakin ingin menghapus "${item.judul}"?`
    );

    if (!yakin) {
      return;
    }

    this.deletingId = item.id_keunggulan;
    this.errorMessage = '';

    this.keunggulanService.delete(item.id_keunggulan).subscribe({

      next: () => {

        this.deletingId = null;

        this.successMessage =
          'Data keunggulan berhasil dihapus.';

        this.loadData();

      },

      error: (err) => {

        this.deletingId = null;

        this.errorMessage =
          err?.error?.message ||
          'Gagal menghapus data keunggulan.';

        console.error('Hapus Keunggulan gagal:', err);

      },

    });

  }

}
