package com.portalpolinema.backend.prestasi;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/prestasi")
@RequiredArgsConstructor
public class PrestasiController {

    private final PrestasiService prestasiService;

    // ==========================================
    // MENAMPILKAN SELURUH DATA PRESTASI
    // ==========================================

    @GetMapping
    public ResponseEntity<List<Prestasi>> getAll() {

        return ResponseEntity.ok(
                prestasiService.getAll()
        );
    }

    // ==========================================
    // MENAMPILKAN PRESTASI BERDASARKAN ID
    // ==========================================

    @GetMapping("/id/{id}")
    public ResponseEntity<Prestasi> getById(
            @PathVariable int id) {

        return ResponseEntity.ok(
                prestasiService.getById(id)
        );
    }

    // ==========================================
    // MENAMBAHKAN PRESTASI
    // ==========================================

    @PostMapping
    public ResponseEntity<Prestasi> create(
            @RequestBody Prestasi prestasi) {

        Prestasi result = prestasiService.create(prestasi);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(result);
    }

    // ==========================================
    // MENGUBAH PRESTASI
    // ==========================================

    @PutMapping("/{id}")
    public ResponseEntity<Prestasi> update(
            @PathVariable int id,
            @RequestBody Prestasi prestasi) {

        return ResponseEntity.ok(
                prestasiService.update(id, prestasi)
        );
    }

    // ==========================================
    // MENGHAPUS PRESTASI
    // ==========================================

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable int id) {

        prestasiService.delete(id);

        return ResponseEntity.noContent().build();
    }
}