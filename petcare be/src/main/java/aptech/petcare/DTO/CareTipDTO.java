package aptech.petcare.DTO;

import aptech.petcare.models.CareTip;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CareTipDTO {
    private Long tipId;
    private String category;
    private String content;

    public static CareTipDTO fromEntity(CareTip t) {
        return CareTipDTO.builder()
                .tipId(t.getTipId())
                .category(t.getCategory())
                .content(t.getContent())
                .build();
    }
}
