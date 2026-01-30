package aptech.petcare.DTO;

import lombok.Data;

@Data public class LoginResponseDTO {
    private String token;
    private UserDTO user;

}
