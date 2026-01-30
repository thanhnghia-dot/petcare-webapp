package aptech.petcare.DTO;

import aptech.petcare.models.Product;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ProductDTO {
    private Long productId;
    private String name;
    private String category;
    private String description;
    private double price;

    public static ProductDTO fromEntity(Product p) {
        return ProductDTO.builder()
                .productId(p.getProductId())
                .name(p.getName())
                .category(p.getCategory())
                .description(p.getDescription())
                .price(p.getPrice())
                .build();
    }
}
