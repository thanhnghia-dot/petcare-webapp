package aptech.petcare.controllers;

import aptech.petcare.DTO.ProductDTO;
import aptech.petcare.models.Product;
import aptech.petcare.services.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService svc;
    @GetMapping
    public ResponseEntity<?> list(){
        return ResponseEntity.ok(svc.list().stream().map(ProductDTO::fromEntity).toList());}
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Product p){
        return ResponseEntity.ok(ProductDTO.fromEntity(svc.save(p))); }
    @PostMapping("/batch")
    public ResponseEntity<?> createBatch(@RequestBody List<Product> products) {
        List<Product> saved = products.stream()
                .map(svc::save)
                .toList();
        return ResponseEntity.ok(saved.stream().map(ProductDTO::fromEntity).toList());
    }
}
