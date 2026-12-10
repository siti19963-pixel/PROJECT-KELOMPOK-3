package com.portalpolinema.backend.prestasi;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Objects;

import org.springframework.stereotype.Service;

import com.portalpolinema.backend.shared.FileStorageService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PrestasiService {

    private final PrestasiRepository prestasiRepository;
    private final FileStorageService fileStorageService;

    // ==========================================
    // MENGAMBIL SELURUH DATA PRESTASI
    // ==========================================

    public List<Prestasi> getAll() {
        return prestasiRepository.findAllByOrderByTahunDesc();
    }

    // ==========================================
    // MENGAMBIL PRESTASI BERDASARKAN ID
    // ==========================================

    public Prestasi getById(int id) {

        return prestasiRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Data prestasi tidak ditemukan"
                        ));
    }

    // ==========================================
    // MENAMBAHKAN PRESTASI
    // ==========================================

    public Prestasi create(Prestasi prestasi) {

        validate(prestasi, true);

        // Menyelesaikan nama foto sementara
        String fotoFinal = finalizeFoto(prestasi.getFoto());

        prestasi.setFoto(fotoFinal);
        prestasi.setJudul(prestasi.getJudul().trim());

        if (prestasi.getKeterangan() != null) {
            prestasi.setKeterangan(
                    prestasi.getKeterangan().trim()
            );
        }

        return prestasiRepository.save(prestasi);
    }

    // ==========================================
    // MENGUBAH DATA PRESTASI
    // ==========================================

    public Prestasi update(int id, Prestasi data) {

        Prestasi prestasi = getById(id);

        validate(data, false);

        String fotoLama = prestasi.getFoto();

        prestasi.setTahun(data.getTahun());
        prestasi.setJudul(data.getJudul().trim());
        prestasi.setKeterangan(
                data.getKeterangan() == null
                        ? null
                        : data.getKeterangan().trim()
        );

        // Mengganti foto jika admin mengunggah foto baru
        if (data.getFoto() != null
                && !data.getFoto().isBlank()
                && !Objects.equals(data.getFoto(), fotoLama)) {

            String fotoBaru = finalizeFoto(data.getFoto());

            prestasi.setFoto(fotoBaru);
        }

        Prestasi hasil = prestasiRepository.save(prestasi);

        // Menghapus foto lama setelah data berhasil disimpan
        if (!Objects.equals(fotoLama, hasil.getFoto())) {
            deleteFotoLama(fotoLama);
        }

        return hasil;
    }

    // ==========================================
    // MENGHAPUS DATA PRESTASI
    // ==========================================

    public void delete(int id) {

        Prestasi prestasi = getById(id);

        prestasiRepository.delete(prestasi);

        // Menghapus foto yang tersimpan di folder upload
        deleteFotoLama(prestasi.getFoto());
    }

    // ==========================================
    // MENYELESAIKAN FOTO SEMENTARA
    // ==========================================

    private String finalizeFoto(String fotoUrl) {

        if (fotoUrl == null || fotoUrl.isBlank()) {
            throw new IllegalArgumentException(
                    "Foto prestasi wajib diisi"
            );
        }

        // Memastikan foto berasal dari folder prestasi
        if (!fotoUrl.startsWith("/uploads/prestasi/")
                || fotoUrl.contains("..")
                || fotoUrl.contains("\\")) {

            throw new IllegalArgumentException(
                    "Lokasi foto prestasi tidak valid"
            );
        }

        try {

            Path fotoPath =
                    fileStorageService.resolvePathFromUrl(fotoUrl);

            if (!Files.isRegularFile(fotoPath)) {
                throw new IllegalArgumentException(
                        "File foto prestasi tidak ditemukan"
                );
            }

            return fileStorageService.finalizeTempUrl(fotoUrl);

        } catch (IOException e) {

            throw new RuntimeException(
                    "Gagal memproses foto prestasi",
                    e
            );
        }
    }

    // ==========================================
    // MENGHAPUS FOTO LAMA
    // ==========================================

    private void deleteFotoLama(String fotoUrl) {

        if (fotoUrl == null || fotoUrl.isBlank()) {
            return;
        }

        // Hanya menghapus foto yang dikelola folder prestasi
        // File dari assets frontend tidak dihapus.
        if (!fotoUrl.startsWith("/uploads/prestasi/")) {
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

    // ==========================================
    // VALIDASI DATA PRESTASI
    // ==========================================

    private void validate(Prestasi prestasi, boolean requireFoto) {

        if (prestasi == null) {
            throw new IllegalArgumentException(
                    "Data prestasi tidak boleh kosong"
            );
        }

        if (prestasi.getTahun() < 1900
                || prestasi.getTahun() > 2100) {

            throw new IllegalArgumentException(
                    "Tahun prestasi tidak valid"
            );
        }

        if (prestasi.getJudul() == null
                || prestasi.getJudul().isBlank()) {

            throw new IllegalArgumentException(
                    "Judul prestasi wajib diisi"
            );
        }

        if (prestasi.getJudul().trim().length() > 150) {
            throw new IllegalArgumentException(
                    "Judul prestasi maksimal 150 karakter"
            );
        }

        if (requireFoto
                && (prestasi.getFoto() == null
                || prestasi.getFoto().isBlank())) {

            throw new IllegalArgumentException(
                    "Foto prestasi wajib diisi"
            );
        }
    }
}