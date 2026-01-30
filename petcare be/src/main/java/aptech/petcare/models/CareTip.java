package aptech.petcare.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "care_tips")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CareTip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long tipId;

    private String category; // Feeding, Grooming, Exercise...
    private String content; // bài viết, video URL
}
