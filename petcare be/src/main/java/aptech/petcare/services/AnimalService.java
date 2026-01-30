package aptech.petcare.services;

import aptech.petcare.models.Animal;
import aptech.petcare.repositories.AnimalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnimalService {
    private final AnimalRepository repo;
    public Animal save(Animal a){ return repo.save(a); }
    public List<Animal> adoptable(){ return repo.findByAdoptableTrue(); }
}
