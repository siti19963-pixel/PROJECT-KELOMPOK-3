package com.portalpolinema.backend.galeri;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Set;
import java.util.Objects;

import org.springframework.stereotype.Service;

import com.portalpolinema.backend.shared.FileStorageService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class GaleriService {

    private final GaleriRepository galeriRepository;
    private final FileStorageService fileStorageService;

    // Mengambil seluruh data galeri
    public List<Galeri> getAll() {
        return galeriRepository.findAll();
    }

    // Mengambil galeri berdasarkan ID
    public Galeri getById(int id) {
        return galeriRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Data galeri tidak ditemukan"));
    }

    // Menambahkan galeri baru
    public Galeri create(Galeri galeri) {

        validate(galeri, true);

        // Mengubah nama foto sementara menjadi nama final
        String fotoFinal = finalizeFoto(galeri.getFoto());

        galeri.setFoto(fotoFinal);

        return galeriRepository.save(galeri);
    }

    // Mengubah data galeri
    public Galeri update(int id, Galeri data) {

        Galeri galeri = getById(id);

        validate(data, false);

        String fotoLama = galeri.getFoto();

        galeri.setJudul(data.getJudul());
        galeri.setDeskripsi(data.getDeskripsi());
        galeri.setKategori(data.getKategori());

        // Jika admin mengunggah foto baru
        if (data.getFoto() != null
                && !data.getFoto().isBlank()
                && !Objects.equals(data.getFoto(), fotoLama)) {

            String fotoBaru = finalizeFoto(data.getFoto());
            galeri.setFoto(fotoBaru);
        }

        Galeri hasil = galeriRepository.save(galeri);

        // Menghapus foto lama setelah perubahan berhasil disimpan
        if (!Objects.equals(fotoLama, hasil.getFoto())) {
            deleteFotoLama(fotoLama);
        }

        return hasil;
    }

    // Menghapus data galeri
    public void delete(int id) {

        Galeri galeri = getById(id);

        galeriRepository.delete(galeri);

        // Menghapus file foto yang tidak digunakan
        deleteFotoLama(galeri.getFoto());
    }

    // Menyelesaikan nama foto sementara
    private String finalizeFoto(String fotoUrl) {

        if (fotoUrl == null || fotoUrl.isBlank()) {
            throw new IllegalArgumentException("Foto wajib diisi");
        }

        // Memastikan foto berasal dari folder galeri
        if (!fotoUrl.startsWith("/uploads/galeri/")
                || fotoUrl.contains("..")
                || fotoUrl.contains("\\")) {

            throw new IllegalArgumentException(
                    "Lokasi foto galeri tidak valid"
            );
        }

        try {

            Path fotoPath =
                    fileStorageService.resolvePathFromUrl(fotoUrl);

            if (!Files.isRegularFile(fotoPath)) {
                throw new IllegalArgumentException(
                        "File foto tidak ditemukan"
                );
            }

            return fileStorageService.finalizeTempUrl(fotoUrl);

        } catch (IOException e) {

            throw new RuntimeException(
                    "Gagal memproses foto galeri",
                    e
            );
        }
    }

    // Menghapus file foto lama
    private void deleteFotoLama(String fotoUrl) {

        if (fotoUrl == null || fotoUrl.isBlank()) {
            return;
        }

        try {

            fileStorageService.deleteFileByUrl(fotoUrl);

        } catch (IOException e) {

            throw new RuntimeException(
                    "Data berhasil diproses, tetapi foto lama gagal dihapus",
                    e
            );
        }
    }

    // Validasi data galeri
    private void validate(Galeri galeri, boolean requireFoto) {

        if (galeri == null) {
            throw new IllegalArgumentException(
                    "Data galeri tidak boleh kosong"
            );
        }

        if (galeri.getJudul() == null
                || galeri.getJudul().isBlank()) {

            throw new IllegalArgumentException(
                    "Judul galeri wajib diisi"
            );
        }

        if (galeri.getDeskripsi() == null
                || galeri.getDeskripsi().isBlank()) {

            throw new IllegalArgumentException(
                    "Deskripsi galeri wajib diisi"
            );
        }

        Set<String> kategoriValid = Set.of(
                "Perkuliahan",
                "Praktikum",
                "Kegiatan",
                "Lingkungan"
        );

        if (galeri.getKategori() == null
                || !kategoriValid.contains(galeri.getKategori())) {

            throw new IllegalArgumentException(
                    "Kategori galeri tidak valid"
            );
        }

        if (requireFoto
                && (galeri.getFoto() == null
                || galeri.getFoto().isBlank())) {

            throw new IllegalArgumentException(
                    "Foto galeri wajib diisi"
            );
        }
    }
}