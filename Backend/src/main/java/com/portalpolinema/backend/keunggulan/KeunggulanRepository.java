package com.portalpolinema.backend.keunggulan;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface KeunggulanRepository
        extends JpaRepository<Keunggulan, Integer> {

    // Mengambil data berdasarkan urutan kartu
    List<Keunggulan> findAllByOrderByUrutanAsc();

    // Mengambil data dengan urutan paling besar
    Optional<Keunggulan> findTopByOrderByUrutanDesc();
}