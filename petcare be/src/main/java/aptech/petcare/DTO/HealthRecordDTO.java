package aptech.petcare.DTO;

import aptech.petcare.models.HealthRecord;
import lombok.Data;

import java.time.LocalDate;

@Data
public class HealthRecordDTO {
    private Long recordId;
    private String type;
    private String description;
    private LocalDate date;

    private Long petId;
    private Long vetId;
    private String vetName;

    public static HealthRecordDTO fromEntity(HealthRecord record) {
        HealthRecordDTO dto = new HealthRecordDTO();
        dto.setRecordId(record.getRecordId());
        dto.setType(record.getType());
        dto.setDescription(record.getDescription());
        dto.setDate(record.getDate());

        if (record.getPet() != null) {
            dto.setPetId(record.getPet().getPetId());
        }

        // Lấy trực tiếp từ Vet, không qua User
        if (record.getVet() != null) {
            dto.setVetId(record.getVet().getVetId()); // Lấy từ Vet
            dto.setVetName(record.getVet().getName());
        }


        return dto;
    }
}
