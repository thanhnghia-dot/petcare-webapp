package aptech.petcare.DTO;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
@Data
public class MultiAppointmentResponseDTO {
    private Long appointmentId;      // có thể là ID đại diện slot
    private Long vetId;
    private String vetName;
    private LocalDateTime dateTime;
    private List<Long> petIds;       // danh sách petId
    private List<String> petNames;   // danh sách petName
    private String status;
}
