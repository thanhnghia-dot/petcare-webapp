package aptech.petcare.DTO;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class PetUpdateDTO {
    private String name;
    private String species;
    private String breed;
    private Integer age;
    private MultipartFile image; // optional
    private String medicalHistory; // optional, có thể ghi vào health record
}
