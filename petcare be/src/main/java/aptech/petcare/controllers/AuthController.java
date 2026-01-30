package aptech.petcare.controllers;

import aptech.petcare.DTO.LoginRequest;
import aptech.petcare.DTO.LoginResponseDTO;
import aptech.petcare.DTO.RegisterRequest;
import aptech.petcare.DTO.UserDTO;
import aptech.petcare.enums.Role;
import aptech.petcare.jwt.JwtUtils;
import aptech.petcare.models.User;
import aptech.petcare.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        User user = userService.register(request);
        return ResponseEntity.ok(Map.of("user", user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String email = request.getEmail();
        String password = request.getPassword();

        return userService.findByEmail(email)
                .map(u -> {
                    System.out.println("Input password: " + password);
                    System.out.println("Stored hash: " + u.getPassword());
                    System.out.println("Matches: " + passwordEncoder.matches(password, u.getPassword()));

                    if (passwordEncoder.matches(password, u.getPassword())) {
                        // Tạo token JWT
                        String token = jwtUtils.generateToken(u.getEmail());

                        // Chuyển user sang DTO để tránh vòng lặp JSON
                        UserDTO userDTO = UserDTO.fromEntity(u);

                        // Trả về DTO
                        LoginResponseDTO response = new LoginResponseDTO();
                        response.setToken(token);
                        response.setUser(userDTO);

                        return ResponseEntity.ok(response);
                    } else {
                        return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
                    }
                })
                .orElse(ResponseEntity.status(401).body(Map.of("message", "Invalid credentials")));
    }

}
