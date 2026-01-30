package aptech.petcare.models;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "animals")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Animal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long animalId;

    private String name;
    private String species;
    private String breed;
    private int age;
    private String healthStatus;
    private boolean adoptable = true;

    @ManyToOne
    @JoinColumn(name = "shelter_id")
    private User shelter;
}
