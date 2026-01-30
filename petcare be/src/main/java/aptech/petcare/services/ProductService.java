package aptech.petcare.services;

import aptech.petcare.models.Product;
import aptech.petcare.repositories.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository repo;
    public Product save(Product p){ return repo.save(p); }
    public List<Product> list(){ return repo.findAll(); }
}
