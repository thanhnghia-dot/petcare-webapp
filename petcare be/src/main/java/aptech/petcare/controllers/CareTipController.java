package aptech.petcare.controllers;

import aptech.petcare.DTO.CareTipDTO;
import aptech.petcare.models.CareTip;
import aptech.petcare.services.CareTipService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/caretips")
@RequiredArgsConstructor
public class CareTipController {
    private final CareTipService svc;
    @GetMapping
    public ResponseEntity<?> list(){
        return ResponseEntity.ok(svc.list().stream().map(CareTipDTO::fromEntity).toList());}
    @PostMapping
    public ResponseEntity<?> create(@RequestBody CareTip t){
        return ResponseEntity.ok(CareTipDTO.fromEntity(svc.save(t))); }
}
