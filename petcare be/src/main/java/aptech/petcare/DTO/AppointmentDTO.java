package aptech.petcare.DTO;

import aptech.petcare.enums.AppointmentStatus;
import aptech.petcare.models.Appointment;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppointmentDTO {
    private Long appointmentId;

    // lấy info cơ bản của Vet
    private Long vetId;
    private String vetName;

    // lấy info cơ bản của Pet
    private Long petId;
    private String petName;

    private LocalDateTime dateTime;
    private AppointmentStatus status;
    private String diagnosis;
    private String treatment;
    private String prescription;
    public static AppointmentDTO fromEntity(Appointment appointment) {
        return AppointmentDTO.builder()
                .appointmentId(appointment.getAppointmentId())
                .vetId(appointment.getVeterinarian() != null ? appointment.getVeterinarian().getVetId() : null)
                .vetName(appointment.getVeterinarian().getUser().getName())
                .petId(appointment.getPet() != null ? appointment.getPet().getPetId() : null)
                .petName(appointment.getPet() != null ? appointment.getPet().getName() : null)
                .dateTime(appointment.getDateTime())
                .status(appointment.getStatus())
                .diagnosis(appointment.getDiagnosis())
                .treatment(appointment.getTreatment())
                .prescription(appointment.getPrescription())
                .build();
    }
}
