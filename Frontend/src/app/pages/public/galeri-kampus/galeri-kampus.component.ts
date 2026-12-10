
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

import {
  GaleriKampusService,
  GaleriKampus,
} from '../../../services/galeri-kampus.service';

@Component({
  selector: 'app-galeri-kampus',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeroSectionComponent
  ],
  templateUrl: './galeri-kampus.component.html',
  styleUrls: ['./galeri-kampus.component.css'],
})
export class GaleriKampusComponent implements OnInit {

  // ==========================================
  // PILIHAN KATEGORI GALERI
  // ==========================================

  kategoriGaleri = [
    'Semua',
    'Perkuliahan',
    'Praktikum',
    'Kegiatan',
    'Lingkungan'
  ];

  selectedKategori = 'Semua';

  // ==========================================
  // DATA GALERI
  // ==========================================

  galeri: GaleriKampus[] = [];

  loading = false;
  errorMessage = '';

  // Penanda ketika menggunakan data contoh
  isUsingSampleData = false;

  // ==========================================
  // DATA CONTOH GALERI DARI FRONTEND
  // Digunakan ketika backend tidak tersedia
  // ==========================================

  private readonly contohGaleri: GaleriKampus[] = [

    {
      id_galeri: -1,
      judul: 'Kegiatan Perkuliahan',
      deskripsi:
        'Kegiatan perkuliahan di laboratorium komputer Polinema PSDKU Lumajang.',
      kategori: 'Perkuliahan',
      foto: 'assets/galeri/Perkuliahan.jpg'
    },

    {
      id_galeri: -2,
      judul: 'Kegiatan Seminar Kampus',
      deskripsi:
        'Dokumentasi kegiatan seminar mahasiswa sebagai sarana menambah wawasan dan pengetahuan.',
      kategori: 'Kegiatan',
      foto: 'assets/galeri/seminar.jpg'
    },

    {
      id_galeri: -3,
      judul: 'Praktikum Laboratorium Komputer',
      deskripsi:
        'Kegiatan praktikum mahasiswa dalam menerapkan materi perkuliahan menggunakan komputer.',
      kategori: 'Praktikum',
      foto: 'assets/galeri/praktikum.jpg'
    },

    {
      id_galeri: -4,
      judul: 'Suasana Lingkungan Kampus',
      deskripsi:
        'Suasana lingkungan kampus yang menjadi tempat berlangsungnya berbagai aktivitas akademik dan kegiatan mahasiswa.',
      kategori: 'Lingkungan',
      foto: 'assets/galeri/Lingkungan Polinema.jpg'
    }

  ];

  constructor(
    private galeriService: GaleriKampusService
  ) {}

  // ==========================================
  // MENGAMBIL DATA KETIKA HALAMAN DIBUKA
  // ==========================================

  ngOnInit(): void {
    this.loadGaleri();
  }

  // ==========================================
  // MENGAMBIL DATA DARI BACKEND
  // ==========================================

  loadGaleri(): void {

    this.loading = true;
    this.errorMessage = '';

    this.galeriService.getAll().subscribe({

      next: (response) => {

        // Data database menjadi prioritas
        this.galeri = (response || []).map((item) => ({
          ...item,

          // Mengubah lokasi foto menjadi URL gambar
          foto: this.galeriService.getFotoUrl(item.foto)
        }));

        // Backend berhasil diakses
        this.isUsingSampleData = false;

        this.loading = false;

      },

      error: (err: HttpErrorResponse) => {

        console.error(
          'Gagal mengambil data Galeri Kampus:',
          err
        );

        this.loading = false;

        // ==========================================
        // BACKEND TIDAK DAPAT DIAKSES
        // TAMPILKAN DATA CONTOH DARI FRONTEND
        // ==========================================

        if (err.status === 0) {

          this.galeri = this.contohGaleri.map(item => ({
            ...item
          }));

          this.isUsingSampleData = true;

          this.errorMessage =
            'Backend belum tersedia. Saat ini menampilkan data contoh.';

        } else {

          // Jika terjadi error selain backend tidak tersedia,
          // jangan langsung mengganti data dengan data contoh.

          this.galeri = [];
          this.isUsingSampleData = false;

          this.errorMessage =
            'Data Galeri Kampus gagal dimuat. Silakan coba kembali.';

        }

      }

    });

  }

  // ==========================================
  // FILTER GALERI BERDASARKAN KATEGORI
  // ==========================================

  get galeriTampil(): GaleriKampus[] {

    return this.selectedKategori === 'Semua'
      ? this.galeri
      : this.galeri.filter(
        (item) => item.kategori === this.selectedKategori
      );

  }

  // ==========================================
  // MEMILIH KATEGORI
  // ==========================================

  pilihKategori(kategori: string): void {

    this.selectedKategori = kategori;

  }

}
