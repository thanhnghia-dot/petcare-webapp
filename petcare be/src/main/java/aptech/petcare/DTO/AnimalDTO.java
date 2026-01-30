package aptech.petcare.DTO;

import aptech.petcare.models.Animal;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AnimalDTO {
    private Long animalId;
    private String name;
    private String species;
    private String breed;
    private int age;
    private String healthStatus;
    private boolean adoptable;
    private Long shelterId;

    public static AnimalDTO fromEntity(Animal a) {
        return AnimalDTO.builder()
                .animalId(a.getAnimalId())
                .name(a.getName())
                .species(a.getSpecies())
                .breed(a.getBreed())
                .age(a.getAge())
                .healthStatus(a.getHealthStatus())
                .adoptable(a.isAdoptable())
                .shelterId(a.getShelter() != null ? a.getShelter().getUserId() : null)
                .build();
    }
}