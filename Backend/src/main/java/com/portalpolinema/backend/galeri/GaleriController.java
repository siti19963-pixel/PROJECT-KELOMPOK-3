package com.portalpolinema.backend.galeri;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/galeri")
@RequiredArgsConstructor
public class GaleriController {

    private final GaleriService galeriService;

    // Menampilkan seluruh data galeri
    @GetMapping
    public ResponseEntity<List<Galeri>> getAll() {
        return ResponseEntity.ok(galeriService.getAll());
    }

    // Menampilkan galeri berdasarkan ID
    @GetMapping("/id/{id}")
    public ResponseEntity<Galeri> getById(@PathVariable int id) {
        return ResponseEntity.ok(galeriService.getById(id));
    }

    // Menambahkan galeri baru
    @PostMapping
    public ResponseEntity<Galeri> create(@RequestBody Galeri galeri) {
        Galeri result = galeriService.create(galeri);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(result);
    }

    // Mengubah data galeri
    @PutMapping("/{id}")
    public ResponseEntity<Galeri> update(
            @PathVariable int id,
            @RequestBody Galeri galeri) {

        return ResponseEntity.ok(
                galeriService.update(id, galeri)
        );
    }

    // Menghapus data galeri
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable int id) {

        galeriService.delete(id);

        return ResponseEntity.noContent().build();
    }
}