package com.portalpolinema.backend.prestasi;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PrestasiRepository
        extends JpaRepository<Prestasi, Integer> {

    // Mengambil data prestasi berdasarkan tahun terbaru
    List<Prestasi> findAllByOrderByTahunDesc();
}