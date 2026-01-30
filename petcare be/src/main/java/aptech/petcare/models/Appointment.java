package aptech.petcare.models;

import aptech.petcare.enums.AppointmentStatus;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long appointmentId;

    @ManyToOne
    @JoinColumn(name = "vet_id")
    @JsonManagedReference
    private Vet veterinarian;

    @ManyToOne
    @JoinColumn(name = "pet_id")
    @JsonManagedReference
    private Pet pet;

    private LocalDateTime dateTime;

    @Enumerated(EnumType.STRING)
    private AppointmentStatus status;
    private String diagnosis;
    private String treatment;
    private String prescription;
}
