package aptech.petcare.DTO;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
@Data
public class MultiAppointmentRequestDTO {
    private Long ownerId;
    private List<Long> petIds;
    private Long vetId;
    private LocalDateTime dateTime; // ISO string: "2025-09-13T10:00:00"
    private String status;
}
