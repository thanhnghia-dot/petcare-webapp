    package aptech.petcare.services;

    import aptech.petcare.DTO.RegisterRequest;
    import aptech.petcare.enums.Role;
    import aptech.petcare.models.User;
    import aptech.petcare.models.Vet;
    import aptech.petcare.repositories.UserRepository;
    import aptech.petcare.repositories.VetRepository;
    import lombok.RequiredArgsConstructor;
    import org.springframework.security.crypto.password.PasswordEncoder;
    import org.springframework.stereotype.Service;

    import java.util.*;

    @Service
    @RequiredArgsConstructor
    public class UserService {
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;
        private final VetRepository vetRepository;

        public User register(RegisterRequest request) {
            User user = new User();
            user.setName(request.getName());
            user.setEmail(request.getEmail());
            user.setPhone(request.getPhone());
            user.setAddress(request.getAddress());
            user.setPassword(passwordEncoder.encode(request.getPassword()));

            // Roles
            Set<Role> roles = (request.getRoles() == null || request.getRoles().isEmpty())
                    ? Set.of(Role.PET_OWNER)
                    : request.getRoles();
            user.setRoles(roles);

            User savedUser = userRepository.save(user);

            // Nếu là vet, tạo thêm record trong bảng Vet
            if (roles.contains(Role.VETERINARIAN)) {
                Vet vet = Vet.builder()
                        .user(savedUser)
                        .specialty(request.getSpecialty()) // thêm vào DTO
                        .certificate(request.getCertificate())
                        .workingHours(request.getWorkingHours())
                        .build();
                vetRepository.save(vet);
            }

            return savedUser;
        }

        public Optional<User> findByEmail(String email) {
            return userRepository.findByEmail(email);
        }
        public User findById(Long userId) {
            Optional<User> user = userRepository.findById(userId);
            return user.orElse(null); // trả về null nếu không tìm thấy
        }

    }

