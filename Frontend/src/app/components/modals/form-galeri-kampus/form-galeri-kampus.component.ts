import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface GaleriKampusFormData {
  id_galeri?: number;
  kategori: string;
  judul: string;
  deskripsi: string;
  foto?: string;
  file?: File | null;
  fileName?: string;
}

@Component({
  selector: 'app-form-galeri-kampus',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-galeri-kampus.component.html',
  styleUrl: './form-galeri-kampus.component.css',
})
export class FormGaleriKampusComponent implements OnDestroy {

  @Input() open = false;

  @Input() mode: 'tambah' | 'edit' = 'tambah';

  @Input() submitting = false;

  @Input() form: GaleriKampusFormData = {
    kategori: '',
    judul: '',
    deskripsi: '',
    foto: '',
    file: null,
    fileName: '',
  };

  @Output() close = new EventEmitter<void>();

  @Output() submit = new EventEmitter<GaleriKampusFormData>();

  kategoriList = [
    'Perkuliahan',
    'Praktikum',
    'Kegiatan',
    'Lingkungan',
  ];

  previewUrl: string | null = null;

  private objectUrl: string | null = null;

  // Memilih dan memeriksa foto
  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    // Validasi jenis file
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Format foto harus JPG, JPEG, PNG, atau WEBP.');
      input.value = '';
      return;
    }

    // Maksimal ukuran foto 5 MB
    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran foto maksimal 5 MB.');
      input.value = '';
      return;
    }

    // Menghapus preview sebelumnya
    this.clearPreview();

    // Menyimpan file untuk dikirim ke parent
    this.form = {
      ...this.form,
      file: file,
      fileName: file.name,
    };

    // Membuat preview foto
    this.objectUrl = URL.createObjectURL(file);
    this.previewUrl = this.objectUrl;
  }

  // Menghapus preview sementara
  private clearPreview(): void {

    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }

    this.previewUrl = null;
  }

  // Menutup modal
  closeModal(): void {
    this.close.emit();
  }

  // Mengirim data formulir ke komponen utama
  submitForm(): void {

    if (
      !this.form.judul?.trim() ||
      !this.form.deskripsi?.trim() ||
      !this.form.kategori
    ) {
      alert('Judul, deskripsi, dan kategori wajib diisi.');
      return;
    }

    if (this.mode === 'tambah' && !this.form.file) {
      alert('Silakan pilih foto galeri terlebih dahulu.');
      return;
    }

    this.submit.emit({
      ...this.form,
    });
  }

  ngOnDestroy(): void {
    this.clearPreview();
  }
}
