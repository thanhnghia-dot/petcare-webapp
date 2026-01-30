package aptech.petcare.controllers;

import aptech.petcare.DTO.PetDTO;
import aptech.petcare.DTO.PetUpdateDTO;
import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import aptech.petcare.repositories.PetRepository;
import aptech.petcare.services.PetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/pets")
@RequiredArgsConstructor
public class PetController {
    private final PetService petService;
    private final PetRepository petRepository;

    @PostMapping("/{ownerId}")
    public ResponseEntity<?> addPet(
            @PathVariable Long ownerId,
            @RequestParam("name") String name,
            @RequestParam("species") String species,
            @RequestParam(value = "breed", required = false) String breed,
            @RequestParam("age") int age,
            @RequestParam(value = "medicalHistory", required = false) String medicalHistory,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        try {
            Pet pet = new Pet();
            pet.setName(name);
            pet.setSpecies(species);
            pet.setBreed(breed);
            pet.setAge(age);
            pet.setMedicalHistory(medicalHistory);

            // Nếu có ảnh thì lưu
            if (image != null && !image.isEmpty()) {
                String folder = "uploads/pets/";
                Path folderPath = Paths.get(folder);
                if (!Files.exists(folderPath)) {
                    Files.createDirectories(folderPath);
                }

                String filename = System.currentTimeMillis() + "_" + image.getOriginalFilename();
                Path filePath = folderPath.resolve(filename);
                Files.write(filePath, image.getBytes());
                pet.setImageUrl("/" + folder + filename);
            }

            Pet savedPet = petService.addPet(ownerId, pet);
            return ResponseEntity.ok(PetDTO.fromEntity(savedPet));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Upload failed");
        }
    }
    @PutMapping("/{petId}")
    public ResponseEntity<Pet> updatePet(
            @PathVariable Long petId,
            @ModelAttribute Pet pet,
            @RequestParam(required = false) MultipartFile image) throws Exception {
        Pet updated = petService.updatePet(petId, pet, image);
        return ResponseEntity.ok(updated);
    }
    @GetMapping("/me")
    public List<PetDTO> getMyPets(@AuthenticationPrincipal User owner) {
        return owner.getPets().stream()
                .map(PetDTO::fromEntity)
                .collect(Collectors.toList());
    }
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<PetDTO>> getPetsByOwner(@PathVariable Long ownerId) {
        List<Pet> pets = petRepository.findByOwnerUserId(ownerId);
        List<PetDTO> petDTOs = pets.stream()
                .map(p -> PetDTO.builder()
                        .petId(p.getPetId())
                        .name(p.getName())
                        .species(p.getSpecies())
                        .breed(p.getBreed())                  // thêm
                        .age(p.getAge())                      // thêm
                        .medicalHistory(p.getMedicalHistory())
                        .imageUrl(p.getImageUrl())// thêm
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(petDTOs);
    }




}
