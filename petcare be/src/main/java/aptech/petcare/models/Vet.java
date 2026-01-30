package aptech.petcare.models;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalTime;
import java.util.List;

@Entity
@Table(name = "vets")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long vetId;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
    private String name;
    private String email;
    private String specialty;
    private String certificate;
    private String workingHours;
    private String phone;
    private String address;


}

