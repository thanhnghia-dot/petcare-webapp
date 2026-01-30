package aptech.petcare.DTO;

import aptech.petcare.models.Pet;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;



@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PetDTO {
    private Long petId;
    private String name;
    private String species;
    private String breed;
    private int age;
    private String medicalHistory;
    private Long ownerId;
    private String imageUrl;
    public static PetDTO fromEntity(Pet p) {
        return PetDTO.builder()
                .petId(p.getPetId())
                .name(p.getName())
                .species(p.getSpecies())
                .breed(p.getBreed())
                .age(p.getAge())
                .medicalHistory(p.getMedicalHistory())
                .imageUrl(p.getImageUrl())
                .ownerId(p.getOwner() != null ? p.getOwner().getUserId() : null)
                .build();
    }
}
