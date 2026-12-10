import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// Model data Prestasi Kampus
export interface PrestasiKampus {
  id_prestasi: number;
  tahun: number;
  judul: string;
  keterangan: string;
  foto: string;
}

// Data yang dikirim ketika tambah atau edit
export interface PrestasiKampusPayload {
  tahun: number;
  judul: string;
  keterangan: string;
  foto: string;
}

// Respons upload foto
export interface PrestasiUploadResponse {
  url: string;
  slug?: string | null;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PrestasiKampusService {

  private readonly apiPrestasi = `${environment.apiUrl}/prestasi`;

  private readonly apiUploads = environment.apiUploads;

  constructor(private http: HttpClient) {}

  // ==========================================
  // MENGAMBIL SEMUA DATA PRESTASI
  // GET /api/prestasi
  // ==========================================

  getAll(): Observable<PrestasiKampus[]> {
    return this.http.get<PrestasiKampus[]>(this.apiPrestasi);
  }

  // ==========================================
  // MENGAMBIL PRESTASI BERDASARKAN ID
  // GET /api/prestasi/id/{id}
  // ==========================================

  getById(id: number): Observable<PrestasiKampus> {
    return this.http.get<PrestasiKampus>(
      `${this.apiPrestasi}/id/${id}`
    );
  }

  // ==========================================
  // UPLOAD FOTO PRESTASI
  // POST /api/uploads
  // ==========================================

  uploadFoto(
    file: File,
    baseName: string
  ): Observable<PrestasiUploadResponse> {

    const formData = new FormData();

    formData.append('baseName', baseName);
    formData.append('dirUploads', 'prestasi');
    formData.append('file', file);

    return this.http.post<PrestasiUploadResponse>(
      this.apiUploads,
      formData
    );
  }

  // ==========================================
  // MENAMBAHKAN DATA PRESTASI
  // POST /api/prestasi
  // ==========================================

  create(
    payload: PrestasiKampusPayload
  ): Observable<PrestasiKampus> {

    return this.http.post<PrestasiKampus>(
      this.apiPrestasi,
      payload
    );
  }

  // ==========================================
  // MENGEDIT DATA PRESTASI
  // PUT /api/prestasi/{id}
  // ==========================================

  update(
    id: number,
    payload: PrestasiKampusPayload
  ): Observable<PrestasiKampus> {

    return this.http.put<PrestasiKampus>(
      `${this.apiPrestasi}/${id}`,
      payload
    );
  }

  // ==========================================
  // MENGHAPUS DATA PRESTASI
  // DELETE /api/prestasi/{id}
  // ==========================================

  delete(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiPrestasi}/${id}`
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
