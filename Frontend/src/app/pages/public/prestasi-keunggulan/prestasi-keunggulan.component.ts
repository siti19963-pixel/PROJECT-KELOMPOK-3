
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { HeroSectionComponent } from '../../../shared/components/hero-section/hero-section.component';

import {
  KeunggulanKampus,
  KeunggulanKampusService,
} from '../../../services/keunggulan-kampus.service';

import {
  PrestasiKampus,
  PrestasiKampusService,
} from '../../../services/prestasi.service';

// ==========================================
// INTERFACE DATA YANG DITAMPILKAN
// ==========================================

interface KeunggulanTampil {
  no: string;
  judul: string;
  deskripsi: string;
}

interface PrestasiTampil {
  tahun: number;
  judul: string;
  keterangan: string;
  foto: string;
}

// ==========================================
// KOMPONEN PRESTASI DAN KEUNGGULAN
// ==========================================

@Component({
  selector: 'app-prestasi-keunggulan',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeroSectionComponent
  ],
  templateUrl: './prestasi-keunggulan.component.html',
  styleUrls: ['./prestasi-keunggulan.component.css'],
})
export class PrestasiKeunggulanComponent implements OnInit {

  // ==========================================
  // DATA KEUNGGULAN KAMPUS
  // ==========================================

  keunggulan: KeunggulanTampil[] = [];

  loadingKeunggulan = false;
  errorKeunggulan = '';

  isUsingSampleKeunggulan = false;

  // ==========================================
  // DATA PRESTASI KAMPUS
  // ==========================================

  prestasi: PrestasiTampil[] = [];

  loadingPrestasi = false;
  errorPrestasi = '';

  isUsingSamplePrestasi = false;

  // ==========================================
  // DATA CONTOH KEUNGGULAN DARI FRONTEND
  // Digunakan ketika backend tidak tersedia
  // ==========================================

  private readonly contohKeunggulan: KeunggulanTampil[] = [

    {
      no: '01',
      judul: 'Pembelajaran Praktik',
      deskripsi:
        'Menekankan keterampilan teknis, proyek aplikatif, dan kesiapan kerja.'
    },

    {
      no: '02',
      judul: 'Pengembangan Skill',
      deskripsi:
        'Berfokus pada pendidikan vokasi berbasis praktik, proyek lapangan, dan kebutuhan industri.'
    },

    {
      no: '03',
      judul: 'Kolaborasi',
      deskripsi:
        'Mencakup kemitraan strategis dengan pemerintah daerah, dunia industri, lembaga, serta kegiatan pengabdian kepada masyarakat.'
    },

    {
      no: '04',
      judul: 'Kreativitas',
      deskripsi:
        'Pembelajaran vokasi berbasis praktik, pameran karya teknologi, serta berbagai kegiatan organisasi dan pengabdian masyarakat.'
    }

  ];

  // ==========================================
  // DATA CONTOH PRESTASI DARI FRONTEND
  // Digunakan ketika backend tidak tersedia
  // ==========================================

  private readonly contohPrestasi: PrestasiTampil[] = [

    {
      tahun: 2026,
      judul: 'Kontes Mobil Hemat Energi (KMHE)',
      keterangan:
        'Tim Wiraraja tampil gemilang di Kategori Prototipe Kelas Motor Pembakaran Dalam (MPD) Etanol.',
      foto: 'assets/prestasi/Prestasi TRO.jpg'
    },

    {
      tahun: 2025,
      judul: 'Meraih K3 Terbaik di Civil Creative Competition',
      keterangan:
        'Mahasiswa PSDKU Lumajang berhasil meraih K3 Terbaik dalam ajang Civil Creative Competition.',
      foto: 'assets/prestasi/Prestasi Sipil.png'
    },

    {
      tahun: 2025,
      judul: 'Juara 3 Redesain Website WIGA',
      keterangan:
        'Mahasiswa Teknologi Informasi mampu berinovasi, berkreasi, dan berkompetisi di era digital.',
      foto: 'assets/prestasi/Prestasi TI.png'
    },

    {
      tahun: 2025,
      judul:
        'Juara 2nd Runner Up Accounting Skills and English Competition (ASEC) 2025',
      keterangan:
        'Mahasiswa Program Studi D3 Akuntansi PSDKU Lumajang berhasil meraih penghargaan Juara 2nd Runner Up dalam ajang Accounting Skills and English Competition (ASEC) 2025 tingkat nasional',
      foto: 'assets/prestasi/Prestasi Akutansi.png'
    }

  ];

  // ==========================================
  // CONSTRUCTOR
  // ==========================================

  constructor(
    private keunggulanService: KeunggulanKampusService,
    private prestasiService: PrestasiKampusService
  ) {}

  // ==========================================
  // MENJALANKAN KETIKA HALAMAN DIBUKA
  // ==========================================

  ngOnInit(): void {
    this.loadKeunggulan();
    this.loadPrestasi();
  }

  // ==========================================
  // MENGAMBIL DATA KEUNGGULAN DARI BACKEND
  // GET /api/keunggulan
  // ==========================================

  loadKeunggulan(): void {

    this.loadingKeunggulan = true;
    this.errorKeunggulan = '';

    this.keunggulanService.getAll().subscribe({

      next: (response: KeunggulanKampus[]) => {

        // Semua data dari database ditampilkan
        this.keunggulan = (response || []).map((item) => ({
          no: String(item.urutan).padStart(2, '0'),
          judul: item.judul,
          deskripsi: item.deskripsi,
        }));

        this.isUsingSampleKeunggulan = false;

        this.loadingKeunggulan = false;

      },

      error: (err: HttpErrorResponse) => {

        console.error(
          'Gagal mengambil data Keunggulan Kampus:',
          err
        );

        this.loadingKeunggulan = false;

        // Backend tidak dapat dihubungi
        if (err.status === 0) {

          this.keunggulan = this.contohKeunggulan.map(item => ({
            ...item
          }));

          this.isUsingSampleKeunggulan = true;

          // Tidak menampilkan pemberitahuan backend
          this.errorKeunggulan = '';

        } else {

          // Error selain backend tidak tersedia
          this.keunggulan = [];

          this.isUsingSampleKeunggulan = false;

          this.errorKeunggulan =
            'Data keunggulan gagal dimuat. Silakan coba kembali.';

        }

      },

    });

  }

  // ==========================================
  // MENGAMBIL DATA PRESTASI DARI BACKEND
  // GET /api/prestasi
  // ==========================================

  loadPrestasi(): void {

    this.loadingPrestasi = true;
    this.errorPrestasi = '';

    this.prestasiService.getAll().subscribe({

      next: (response: PrestasiKampus[]) => {

        // Semua data dari database ditampilkan
        this.prestasi = (response || []).map((item) => ({
          tahun: item.tahun,
          judul: item.judul,
          keterangan: item.keterangan || '',
          foto: this.prestasiService.getFotoUrl(item.foto),
        }));

        this.isUsingSamplePrestasi = false;

        this.loadingPrestasi = false;

      },

      error: (err: HttpErrorResponse) => {

        console.error(
          'Gagal mengambil data Prestasi Kampus:',
          err
        );

        this.loadingPrestasi = false;

        // Backend tidak dapat dihubungi
        if (err.status === 0) {

          this.prestasi = this.contohPrestasi.map(item => ({
            ...item
          }));

          this.isUsingSamplePrestasi = true;

          // Tidak menampilkan pemberitahuan backend
          this.errorPrestasi = '';

        } else {

          // Error selain backend tidak tersedia
          this.prestasi = [];

          this.isUsingSamplePrestasi = false;

          this.errorPrestasi =
            'Data prestasi gagal dimuat. Silakan coba kembali.';

        }

      },

    });

  }

}
