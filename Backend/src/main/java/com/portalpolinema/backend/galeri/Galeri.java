package com.portalpolinema.backend.galeri;

import lombok.*;
import jakarta.persistence.*;

@Entity
@Table(name = "galeri_kampus")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Galeri {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_galeri;

    @Column(nullable = false, length = 150)
    private String judul;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String deskripsi;

    @Column(nullable = false, length = 30)
    private String kategori;

    @Column(nullable = false, length = 255)
    private String foto;
}
