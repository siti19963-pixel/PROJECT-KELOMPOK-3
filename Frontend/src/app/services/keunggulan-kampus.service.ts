import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// Struktur data Keunggulan Kampus
export interface KeunggulanKampus {
  id_keunggulan: number;
  urutan: number;
  judul: string;
  deskripsi: string;
}

// Struktur data untuk tambah dan ubah
export interface KeunggulanKampusPayload {
  judul: string;
  deskripsi: string;
}

@Injectable({
  providedIn: 'root',
})
export class KeunggulanKampusService {

  private readonly apiUrl = `${environment.apiUrl}/keunggulan`;

  constructor(private http: HttpClient) {}

  // Mengambil semua data
  getAll(): Observable<KeunggulanKampus[]> {
    return this.http.get<KeunggulanKampus[]>(this.apiUrl);
  }

  // Mengambil data berdasarkan ID
  getById(id: number): Observable<KeunggulanKampus> {
    return this.http.get<KeunggulanKampus>(
      `${this.apiUrl}/id/${id}`
    );
  }

  // Menambahkan data
  create(
    data: KeunggulanKampusPayload
  ): Observable<KeunggulanKampus> {
    return this.http.post<KeunggulanKampus>(
      this.apiUrl,
      data
    );
  }

  // Mengubah data
  update(
    id: number,
    data: KeunggulanKampusPayload
  ): Observable<KeunggulanKampus> {
    return this.http.put<KeunggulanKampus>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  // Menghapus data
  delete(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
