package aptech.petcare.services;

import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import aptech.petcare.repositories.PetRepository;
import aptech.petcare.repositories.UserRepository;
import io.jsonwebtoken.io.IOException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@Service
@RequiredArgsConstructor
public class PetService {
    private final PetRepository petRepo;
    private final UserRepository userRepo;
    private final PetRepository petRepository;

    public Pet findById(Long petId) {
        return petRepository.findById(petId)
                .orElseThrow(() -> new RuntimeException("Pet not found"));
    }
    public Pet addPet(Long ownerId, Pet pet) {
        User owner = userRepo.findById(ownerId).orElseThrow(() -> new RuntimeException("Owner not found"));
        pet.setOwner(owner);
        return petRepo.save(pet);
    }

    public Pet updatePet(Long petId, Pet updatedPet, MultipartFile image) throws IOException {
        Optional<Pet> optionalPet = petRepository.findById(petId);
        if (optionalPet.isEmpty()) throw new RuntimeException("Pet not found");

        Pet pet = optionalPet.get();
        pet.setName(updatedPet.getName());
        pet.setSpecies(updatedPet.getSpecies());
        pet.setBreed(updatedPet.getBreed());
        pet.setAge(updatedPet.getAge());
        pet.setMedicalHistory(updatedPet.getMedicalHistory());

        if (image != null && !image.isEmpty()) {
            pet.setImageUrl("/images/" + image.getOriginalFilename());
        }

        return petRepository.save(pet);
    }
}
