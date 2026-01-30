package aptech.petcare.DTO;

import lombok.Data;

@Data
public class CreateAppointmentDTO {
    private Long ownerId;
    private Long vetId;
    private Long petId;
    private String date;  // ISO string
    private String status;
}
