package com.portalpolinema.backend.keunggulan;

import java.util.List;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class KeunggulanService {

    private final KeunggulanRepository keunggulanRepository;

    // Mengambil seluruh data keunggulan
    public List<Keunggulan> getAll() {
        return keunggulanRepository.findAllByOrderByUrutanAsc();
    }

    // Mengambil data berdasarkan ID
    public Keunggulan getById(int id) {
        return keunggulanRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Data keunggulan tidak ditemukan"
                        ));
    }

    // Menambahkan keunggulan baru
    public Keunggulan create(Keunggulan data) {

        validate(data);

        // Menentukan nomor urutan secara otomatis
        int urutan = keunggulanRepository
                .findTopByOrderByUrutanDesc()
                .map(item -> item.getUrutan() + 1)
                .orElse(1);

        data.setUrutan(urutan);

        data.setJudul(data.getJudul().trim());
        data.setDeskripsi(data.getDeskripsi().trim());

        return keunggulanRepository.save(data);
    }

    // Mengubah data keunggulan
    public Keunggulan update(int id, Keunggulan data) {

        Keunggulan keunggulan = getById(id);

        validate(data);

        keunggulan.setJudul(data.getJudul().trim());
        keunggulan.setDeskripsi(data.getDeskripsi().trim());

        return keunggulanRepository.save(keunggulan);
    }

    // Menghapus data keunggulan
    public void delete(int id) {

        Keunggulan keunggulan = getById(id);

        keunggulanRepository.delete(keunggulan);

        // Merapikan nomor setelah data dihapus
        normalizeUrutan();
    }

    // Merapikan nomor urutan kartu
    private void normalizeUrutan() {

        List<Keunggulan> data =
                keunggulanRepository.findAllByOrderByUrutanAsc();

        for (int i = 0; i < data.size(); i++) {
            data.get(i).setUrutan(i + 1);
        }

        keunggulanRepository.saveAll(data);
    }

    // Validasi data
    private void validate(Keunggulan data) {

        if (data == null) {
            throw new IllegalArgumentException(
                    "Data keunggulan tidak boleh kosong"
            );
        }

        if (data.getJudul() == null
                || data.getJudul().isBlank()) {

            throw new IllegalArgumentException(
                    "Judul keunggulan wajib diisi"
            );
        }

        if (data.getDeskripsi() == null
                || data.getDeskripsi().isBlank()) {

            throw new IllegalArgumentException(
                    "Deskripsi keunggulan wajib diisi"
            );
        }

        if (data.getJudul().trim().length() > 150) {
            throw new IllegalArgumentException(
                    "Judul maksimal 150 karakter"
            );
        }
    }
}