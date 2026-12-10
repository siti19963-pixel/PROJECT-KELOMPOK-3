package com.portalpolinema.backend.keunggulan;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "keunggulan_kampus")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Keunggulan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_keunggulan;

    @Column(nullable = false)
    private int urutan;

    @Column(nullable = false, length = 150)
    private String judul;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String deskripsi;
}