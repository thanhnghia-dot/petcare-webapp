package aptech.petcare.controllers;

import aptech.petcare.DTO.AnimalDTO;
import aptech.petcare.models.Animal;
import aptech.petcare.services.AnimalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/animals")
@RequiredArgsConstructor
public class AnimalController {
    private final AnimalService svc;

    @PostMapping("/shelter/{shelterId}")
    public ResponseEntity<?> add(@PathVariable Long shelterId, @RequestBody Animal a) {
        // set shelter entity in service (omitted for brevity)
        return ResponseEntity.ok(AnimalDTO.fromEntity(svc.save(a)));
    }

    @GetMapping("/adoptable")
    public ResponseEntity<?> adoptable() {
        return ResponseEntity.ok(svc.adoptable().stream().map(AnimalDTO::fromEntity).toList());
    }
}

