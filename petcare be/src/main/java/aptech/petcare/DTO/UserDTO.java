package aptech.petcare.DTO;

import aptech.petcare.enums.Role;
import aptech.petcare.models.User;
import lombok.*;

import java.util.Set;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserDTO {
    private Long userId;
    private String name;
    private String email;
    private String phone;
    private String address;
    private Set<Role> roles;
    private boolean locked;

    public static UserDTO fromEntity(User u) {
        return UserDTO.builder()
                .userId(u.getUserId())
                .name(u.getName())
                .email(u.getEmail())
                .phone(u.getPhone())
                .address(u.getAddress())
                .roles(u.getRoles())
                .locked(u.isLocked())
                .build();
    }
}
