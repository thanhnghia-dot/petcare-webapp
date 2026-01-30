package aptech.petcare.controllers;

import aptech.petcare.DTO.AppointmentResponseDTO;
import aptech.petcare.DTO.PetDTO;
import aptech.petcare.DTO.PetOwnerWithPetsDTO;
import aptech.petcare.enums.AppointmentStatus;
import aptech.petcare.enums.Role;
import aptech.petcare.models.Appointment;
import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import aptech.petcare.models.Vet;
import aptech.petcare.repositories.AppointmentRepository;
import aptech.petcare.repositories.PetRepository;
import aptech.petcare.repositories.UserRepository;
import aptech.petcare.repositories.VetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/vets")
@RequiredArgsConstructor
public class VetController {

    private final VetRepository vetRepository;
    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final PetRepository petRepository;

    // 1️⃣ Lấy danh sách tất cả vets
    @GetMapping
    public List<Vet> getAllVets() {
        return vetRepository.findAll();
    }

    // 2️⃣ Lấy vet theo id
    @GetMapping("/{vetId}")
    public Vet getVet(@PathVariable Long vetId) {
        return vetRepository.findById(vetId)
                .orElseThrow(() -> new RuntimeException("Vet not found"));
    }

    // 3️⃣ Thêm vet mới
    @PostMapping
    public Vet createVet(@RequestBody Vet vet) {
        return vetRepository.save(vet);
    }
    @PutMapping("/appointments/{appointmentId}/notes")
    public ResponseEntity<Appointment> saveAppointmentNotes(
            @PathVariable Long appointmentId,
            @RequestParam String diagnosis,
            @RequestParam String treatment,
            @RequestParam String prescription
    ) {
        Appointment appt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        appt.setDiagnosis(diagnosis);
        appt.setTreatment(treatment);
        appt.setPrescription(prescription);

        appointmentRepository.save(appt);
        return ResponseEntity.ok(appt);
    }

    // 4️⃣ Cập nhật hồ sơ vet (chuyên môn, kinh nghiệm, khung giờ rảnh)
    @PutMapping("/{vetId}/profile")
    public ResponseEntity<Vet> updateProfile(
            @PathVariable Long vetId,
            @RequestBody Vet updatedVet
    ) {
        Vet vet = vetRepository.findById(vetId)
                .orElseThrow(() -> new RuntimeException("Vet not found"));

        // Cập nhật các trường
        vet.setSpecialty(updatedVet.getSpecialty());
        vet.setCertificate(updatedVet.getCertificate());
        vet.setWorkingHours(updatedVet.getWorkingHours());
        vet.setPhone(updatedVet.getPhone());
        vet.setAddress(updatedVet.getAddress());

        vetRepository.save(vet);
        return ResponseEntity.ok(vet);
    }


    // 5️⃣ Lấy lịch hẹn của vet đang đăng nhập
    @GetMapping("/appointments")
    public List<AppointmentResponseDTO> getAppointments(@AuthenticationPrincipal User user) {
        Vet vet = vetRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Vet profile not found"));


        return appointmentRepository.findByVeterinarian(vet)
                .stream()
                .map(AppointmentResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    // 6️⃣ Chấp nhận hoặc từ chối lịch hẹn
    @PutMapping("/appointments/{appointmentId}/status")
    public ResponseEntity<Appointment> updateAppointmentStatus(
            @PathVariable Long appointmentId,
            @RequestParam AppointmentStatus status
    ) {
        Appointment appt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        appt.setStatus(status);
        appointmentRepository.save(appt);
        return ResponseEntity.ok(appt);
    }

    // 7️⃣ Thêm ghi chú sau khi khám (tiếp nhận thú cưng)
    @PutMapping("/appointments/{appointmentId}/accept")
    public ResponseEntity<Appointment> acceptAppointment(@PathVariable Long appointmentId) {
        Appointment appt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        appt.setStatus(AppointmentStatus.CONFIRMED);
        appointmentRepository.save(appt);
        return ResponseEntity.ok(appt);
    }

    @PutMapping("/appointments/{appointmentId}/reject")
    public ResponseEntity<Appointment> rejectAppointment(@PathVariable Long appointmentId) {
        Appointment appt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        appt.setStatus(AppointmentStatus.CANCELLED);
        appointmentRepository.save(appt);
        return ResponseEntity.ok(appt);
    }



    @GetMapping("/pet-owners")
    public ResponseEntity<List<PetOwnerWithPetsDTO>> getAllPetOwnersWithPets() {
        // Lấy tất cả Pet Owner
        List<User> owners = userRepository.findAllByRoles(Role.PET_OWNER);

        // Map sang DTO
        List<PetOwnerWithPetsDTO> result = owners.stream().map(owner -> {
            List<Pet> pets = petRepository.findByOwnerUserId(owner.getUserId());

            List<PetDTO> petDTOs = pets.stream().map(p -> PetDTO.builder()
                    .petId(p.getPetId())
                    .name(p.getName())
                    .species(p.getSpecies())
                    .breed(p.getBreed())
                    .age(p.getAge())
                    .medicalHistory(p.getMedicalHistory())
                    .imageUrl(p.getImageUrl())
                    .build()).collect(Collectors.toList());

            return PetOwnerWithPetsDTO.builder()
                    .userId(owner.getUserId())
                    .name(owner.getName())
                    .email(owner.getEmail())
                    .totalPets(pets.size())
                    .pets(petDTOs)
                    .build();
        }).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }
}
