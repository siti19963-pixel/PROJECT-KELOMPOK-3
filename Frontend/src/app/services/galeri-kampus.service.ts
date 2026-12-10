import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// Kategori Galeri Kampus
export type KategoriGaleri =
  | 'Perkuliahan'
  | 'Praktikum'
  | 'Kegiatan'
  | 'Lingkungan';

// Model data Galeri Kampus
export interface GaleriKampus {
  id_galeri: number;
  judul: string;
  deskripsi: string;
  kategori: KategoriGaleri;
  foto: string;
}

// Data yang dikirim ketika tambah atau edit galeri
export interface GaleriKampusPayload {
  judul: string;
  deskripsi: string;
  kategori: KategoriGaleri;
  foto: string;
}

// Respons upload gambar
export interface GaleriUploadResponse {
  url: string;
  slug?: string | null;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class GaleriKampusService {

  private readonly apiGaleri = `${environment.apiUrl}/galeri`;

  private readonly apiUploads = environment.apiUploads;

  constructor(private http: HttpClient) {}

  // ==========================================
  // MENGAMBIL SEMUA DATA GALERI
  // GET /api/galeri
  // ==========================================

  getAll(): Observable<GaleriKampus[]> {
    return this.http.get<GaleriKampus[]>(this.apiGaleri);
  }

  // ==========================================
  // MENGAMBIL GALERI BERDASARKAN ID
  // GET /api/galeri/id/{id}
  // ==========================================

  getById(id: number): Observable<GaleriKampus> {
    return this.http.get<GaleriKampus>(
      `${this.apiGaleri}/id/${id}`
    );
  }

  // ==========================================
  // UPLOAD FOTO GALERI
  // POST /api/uploads
  // ==========================================

  uploadFoto(
    file: File,
    baseName: string
  ): Observable<GaleriUploadResponse> {

    const formData = new FormData();

    formData.append('baseName', baseName);
    formData.append('dirUploads', 'galeri');
    formData.append('file', file);

    return this.http.post<GaleriUploadResponse>(
      this.apiUploads,
      formData
    );
  }

  // ==========================================
  // MENAMBAHKAN DATA GALERI
  // POST /api/galeri
  // ==========================================

  create(
    payload: GaleriKampusPayload
  ): Observable<GaleriKampus> {

    return this.http.post<GaleriKampus>(
      this.apiGaleri,
      payload
    );
  }

  // ==========================================
  // MENGEDIT DATA GALERI
  // PUT /api/galeri/{id}
  // ==========================================

  update(
    id: number,
    payload: GaleriKampusPayload
  ): Observable<GaleriKampus> {

    return this.http.put<GaleriKampus>(
      `${this.apiGaleri}/${id}`,
      payload
    );
  }

  // ==========================================
  // MENGHAPUS DATA GALERI
  // DELETE /api/galeri/{id}
  // ==========================================

  delete(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiGaleri}/${id}`
    );
  }

  // ==========================================
  // MEMBUAT URL UNTUK MENAMPILKAN FOTO
  // ==========================================

  getFotoUrl(foto: string): string {

    if (!foto) {
      return '';
    }

    return `${environment.apiDownload}?url=${encodeURIComponent(foto)}&inline=true`;
  }
}
