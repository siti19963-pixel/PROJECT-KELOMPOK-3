package com.portalpolinema.backend.keunggulan;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class KeunggulanDataInitializer implements CommandLineRunner {

    private final KeunggulanRepository keunggulanRepository;

    @Override
    public void run(String... args) {

        // Jangan memasukkan data lagi jika tabel sudah berisi data
        if (keunggulanRepository.count() > 0) {
            System.out.println("Data keunggulan sudah tersedia.");
            return;
        }

        // Data awal Keunggulan Kampus
        List<Keunggulan> dataAwal = List.of(

                Keunggulan.builder()
                        .urutan(1)
                        .judul("Pembelajaran Praktik")
                        .deskripsi("Menekankan keterampilan teknis, proyek aplikatif, dan kesiapan kerja.")
                        .build(),

                Keunggulan.builder()
                        .urutan(2)
                        .judul("Pengembangan Skill")
                        .deskripsi("Berfokus pada pendidikan vokasi berbasis praktik, proyek lapangan, dan kebutuhan industri.")
                        .build(),

                Keunggulan.builder()
                        .urutan(3)
                        .judul("Kolaborasi")
                        .deskripsi("Mencakup kemitraan strategis dengan pemerintah daerah, dunia industri, lembaga, serta kegiatan pengabdian kepada masyarakat.")
                        .build(),

                Keunggulan.builder()
                        .urutan(4)
                        .judul("Kreativitas")
                        .deskripsi("Pembelajaran vokasi berbasis praktik, pameran karya teknologi, serta berbagai kegiatan organisasi dan pengabdian masyarakat.")
                        .build()
        );

        keunggulanRepository.saveAll(dataAwal);

        System.out.println("Empat data awal Keunggulan Kampus berhasil ditambahkan.");
    }
}