package aptech.petcare.controllers;

import aptech.petcare.DTO.UserDTO;
import aptech.petcare.services.UserService;
import aptech.petcare.jwt.JwtUtils;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final JwtUtils jwtUtils;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        String password = payload.get("password");

        return userService.findByEmail(email)
                .map(u -> {
                    if (passwordEncoder.matches(password, u.getPassword())) {
                        // Nếu muốn gửi role trong token
                        String role = u.getRoles().stream().findFirst().map(Enum::name).orElse("PET_OWNER");
                        String token = jwtUtils.generateToken(u.getEmail());

                        Map<String, Object> response = Map.of(
                                "token", token,
                                "user", UserDTO.fromEntity(u)
                        );
                        return ResponseEntity.ok(response);
                    } else {
                        return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
                    }
                })
                .orElse(ResponseEntity.status(401).body(Map.of("message", "Invalid credentials")));
    }


}
