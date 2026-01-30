package aptech.petcare.DTO;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class PetOwnerWithPetsDTO {
    private Long userId;
    private String name;
    private String email;
    private Integer totalPets;
    private List<PetDTO> pets;
}