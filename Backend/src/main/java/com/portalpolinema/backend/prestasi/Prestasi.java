package com.portalpolinema.backend.prestasi;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "prestasi_kampus")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Prestasi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_prestasi;

    @Column(nullable = false)
    private int tahun;

    @Column(nullable = false, length = 150)
    private String judul;

    @Column(columnDefinition = "TEXT")
    private String keterangan;

    @Column(nullable = false, length = 255)
    private String foto;
}