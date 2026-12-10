import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Struktur data form Prestasi
export interface PrestasiFormData {
  id_prestasi?: number;
  tahun: number | null;
  judul: string;
  keterangan: string;
  foto: string;
  file: File | null;
  fileName: string;
}

@Component({
  selector: 'app-form-prestasi',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ],
  templateUrl: './form-prestasi.component.html',
  styleUrl: './form-prestasi.component.css',
})
export class FormPrestasiComponent {

  // Status modal
  @Input() open = false;
  @Input() mode: 'tambah' | 'edit' = 'tambah';
  @Input() submitting = false;

  // Data form dari halaman admin
  @Input() form: PrestasiFormData = {
    tahun: new Date().getFullYear(),
    judul: '',
    keterangan: '',
    foto: '',
    file: null,
    fileName: '',
  };

  // Event untuk halaman admin
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<PrestasiFormData>();

  // Pratinjau foto
  previewUrl = '';

  // Pesan validasi
  errorMessage = '';

  // ==========================================
  // MEMILIH FOTO
  // ==========================================

  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.errorMessage = '';

    // Format foto yang diperbolehkan
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowedTypes.includes(file.type)) {

      this.errorMessage =
        'Format foto harus JPG, JPEG, PNG, atau WEBP.';

      input.value = '';
      return;
    }

    // Maksimal 5 MB
    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {

      this.errorMessage =
        'Ukuran foto maksimal 5 MB.';

      input.value = '';
      return;
    }

    // Menghapus preview sebelumnya
    this.clearPreview();

    // Menyimpan file yang dipilih
    this.form.file = file;
    this.form.fileName = file.name;

    // Membuat preview foto
    this.previewUrl = URL.createObjectURL(file);

  }

  // ==========================================
  // MENGHAPUS PREVIEW
  // ==========================================

  private clearPreview(): void {

    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = '';
    }

  }

  // ==========================================
  // MENUTUP MODAL
  // ==========================================

  closeModal(): void {

    if (this.submitting) {
      return;
    }

    this.clearPreview();
    this.errorMessage = '';

    this.close.emit();

  }

  // ==========================================
  // MENYIMPAN FORM
  // ==========================================

  submitForm(): void {

    if (this.submitting) {
      return;
    }

    this.errorMessage = '';

    // Validasi tahun
    if (
      !this.form.tahun ||
      !Number.isInteger(Number(this.form.tahun)) ||
      this.form.tahun < 1900 ||
      this.form.tahun > 2100
    ) {

      this.errorMessage =
        'Tahun prestasi harus berupa angka antara 1900 sampai 2100.';

      return;
    }

    // Validasi judul
    if (!this.form.judul || !this.form.judul.trim()) {

      this.errorMessage =
        'Judul prestasi wajib diisi.';

      return;
    }

    if (this.form.judul.trim().length > 150) {

      this.errorMessage =
        'Judul prestasi maksimal 150 karakter.';

      return;
    }

    // Foto wajib diisi ketika tambah data baru
    if (
      this.mode === 'tambah' &&
      !this.form.file &&
      !this.form.foto
    ) {

      this.errorMessage =
        'Foto prestasi wajib dipilih.';

      return;
    }

    // Mengirim data ke halaman admin
    this.submit.emit({
      ...this.form,
      judul: this.form.judul.trim(),
      keterangan: this.form.keterangan?.trim() || '',
      tahun: Number(this.form.tahun),
    });

  }

}
