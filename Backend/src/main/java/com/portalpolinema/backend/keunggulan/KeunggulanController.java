package com.portalpolinema.backend.keunggulan;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/keunggulan")
@RequiredArgsConstructor
public class KeunggulanController {

    private final KeunggulanService keunggulanService;

    // Menampilkan seluruh data
    @GetMapping
    public ResponseEntity<List<Keunggulan>> getAll() {
        return ResponseEntity.ok(
                keunggulanService.getAll()
        );
    }

    // Menampilkan berdasarkan ID
    @GetMapping("/id/{id}")
    public ResponseEntity<Keunggulan> getById(
            @PathVariable int id) {

        return ResponseEntity.ok(
                keunggulanService.getById(id)
        );
    }

    // Menambahkan data
    @PostMapping
    public ResponseEntity<Keunggulan> create(
            @RequestBody Keunggulan data) {

        Keunggulan result =
                keunggulanService.create(data);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(result);
    }

    // Mengubah data
    @PutMapping("/{id}")
    public ResponseEntity<Keunggulan> update(
            @PathVariable int id,
            @RequestBody Keunggulan data) {

        return ResponseEntity.ok(
                keunggulanService.update(id, data)
        );
    }

    // Menghapus data
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable int id) {

        keunggulanService.delete(id);

        return ResponseEntity.noContent().build();
    }
}