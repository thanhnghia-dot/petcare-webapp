package aptech.petcare.services;

import aptech.petcare.models.User;
import aptech.petcare.models.Vet;
import aptech.petcare.repositories.UserRepository;
import aptech.petcare.repositories.VetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VetService {
    private final UserRepository userRepository;
    private final VetRepository vetRepository;

    public Vet createVetFromExistingUser(Long userId, String specialty, String certificate, String workingHours) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (vetRepository.findByUser(user).isPresent()) {
            throw new RuntimeException("Vet already exists for this user");
        }

        Vet vet = Vet.builder()
                .user(user)
                .specialty(specialty)
                .certificate(certificate)
                .workingHours(workingHours)
                .build();

        return vetRepository.save(vet);
    }
    public Vet findById(Long vetId) {
        return vetRepository.findById(vetId)
                .orElseThrow(() -> new RuntimeException("Vet not found"));
    }
}
