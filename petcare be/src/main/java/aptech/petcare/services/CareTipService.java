package aptech.petcare.services;

import aptech.petcare.models.CareTip;
import aptech.petcare.repositories.CareTipRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CareTipService {
    private final CareTipRepository repo;
    public CareTip save(CareTip t){ return repo.save(t); }
    public List<CareTip> list(){ return repo.findAll(); }
}
