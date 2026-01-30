package aptech.petcare.DTO;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CreateAppointmentRequest {
    private Long veterinarianId; // id của Vet
    private Long petId;
    private LocalDateTime dateTime;
}
