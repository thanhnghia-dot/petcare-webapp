package aptech.petcare.DTO;

import aptech.petcare.enums.Role; // phải import enum Role
import lombok.Data;

import java.util.Set;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String phone;
    private String address;
    private String password;
    private Set<Role> roles;
    private String specialty;
    private String certificate;
    private String workingHours;// có thể null → mặc định PET_OWNER
}
