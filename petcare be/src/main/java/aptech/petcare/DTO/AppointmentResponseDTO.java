package aptech.petcare.DTO;

import aptech.petcare.enums.AppointmentStatus;
import aptech.petcare.models.Appointment;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AppointmentResponseDTO {
    private Long appointmentId;
    private Long petId;
    private String petName;
    private String vetName;
    private LocalDateTime dateTime;
    private AppointmentStatus status;
    private String diagnosis;
    private String treatment;
    private String prescription;

    public static AppointmentResponseDTO fromEntity(Appointment appt) {
        AppointmentResponseDTO dto = new AppointmentResponseDTO();
        dto.setAppointmentId(appt.getAppointmentId());
        dto.setPetId(appt.getPet().getPetId());
        dto.setPetName(appt.getPet().getName());
        if (appt.getVeterinarian() != null && appt.getVeterinarian().getUser() != null) {
            dto.setVetName(appt.getVeterinarian().getUser().getName());
        }
        dto.setDateTime(appt.getDateTime());
        dto.setStatus(appt.getStatus());
        dto.setDiagnosis(appt.getDiagnosis());
        dto.setTreatment(appt.getTreatment());
        dto.setPrescription(appt.getPrescription());
        return dto;
    }
}
