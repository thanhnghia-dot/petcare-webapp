package aptech.petcare.controllers;

import aptech.petcare.DTO.*;
import aptech.petcare.enums.AppointmentStatus;
import aptech.petcare.enums.Role;
import aptech.petcare.models.*;
import aptech.petcare.repositories.AppointmentRepository;
import aptech.petcare.repositories.PetRepository;
import aptech.petcare.repositories.UserRepository;
import aptech.petcare.repositories.VetRepository;
import aptech.petcare.services.AppointmentService;
import aptech.petcare.services.PetService;
import aptech.petcare.services.UserService;
import aptech.petcare.services.VetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final PetRepository petRepository;
    private final UserService userService;
    private final VetRepository vetRepository;
    private final AppointmentService appointmentService;
    private final VetService vetService;
    private final PetService petService;
    @GetMapping("/vet/{vetId}")
    public ResponseEntity<List<AppointmentDTO>> getAppointmentsByVet(
            @PathVariable Long vetId,
            @RequestParam(required = false) String date) {

        List<AppointmentDTO> appointments;
        if (date != null) {
            appointments = appointmentService.getAppointmentsByVetAndDate(vetId, date);
        } else {
            appointments = appointmentService.getAppointmentsByVet(vetId);
        }
        return ResponseEntity.ok(appointments);
    }
    // 1️⃣ Lấy danh sách veterinarians
    @GetMapping("/vets")
    public List<VetDTO> getVets() {
        return userRepository.findByRolesContaining(Role.VETERINARIAN)
                .stream()
                .map(v -> {
                    VetDTO dto = new VetDTO();
                    dto.setUserId(v.getUserId());
                    dto.setName(v.getName());
                    dto.setEmail(v.getEmail());
                    return dto;
                })
                .collect(Collectors.toList());
    }
    // 2️⃣ Lấy danh sách pets của owner (dựa trên token)
    @GetMapping("/pets")
    public List<PetDTO> getOwnerPets(@AuthenticationPrincipal User owner) {
        return petRepository.findByOwner(owner)
                .stream()
                .map(PetDTO::fromEntity)
                .collect(Collectors.toList());
    }
    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody CreateAppointmentDTO dto) {
        LocalDateTime dateTime;
        try {
            dateTime = LocalDateTime.parse(dto.getDate()); // ISO format
        } catch (DateTimeParseException e) {
            return ResponseEntity.badRequest().body("Invalid date format");
        }

        // Kiểm tra trùng slot: vet đã bận chưa
        boolean exists = appointmentRepository.existsByVeterinarian_VetIdAndDateTime(dto.getVetId(), dateTime);
        if (exists) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Slot already booked, please choose another time");
        }

        // Lấy vet và pet từ DB
        Vet vet = vetRepository.findById(dto.getVetId())
                .orElseThrow(() -> new RuntimeException("Vet not found"));
        Pet pet = petRepository.findById(dto.getPetId())
                .orElseThrow(() -> new RuntimeException("Pet not found"));

        // Tạo appointment
        Appointment appt = Appointment.builder()
                .veterinarian(vet)
                .pet(pet)
                .dateTime(dateTime)
                .status(dto.getStatus() != null ? AppointmentStatus.valueOf(dto.getStatus()) : AppointmentStatus.PENDING)
                .build();

        appointmentRepository.save(appt);

        // Trả về đầy đủ info (petName, vetName) cho frontend
        Map<String, Object> response = new HashMap<>();
        response.put("appointmentId", appt.getAppointmentId());
        response.put("petId", appt.getPet().getPetId());
        response.put("petName", appt.getPet().getName());
        response.put("vetId", appt.getVeterinarian().getVetId());
        response.put("vetName", appt.getVeterinarian().getUser().getName());
        response.put("dateTime", appt.getDateTime());
        response.put("status", appt.getStatus().name());

        return ResponseEntity.ok(response);
    }
    @PostMapping("/multi")
    public ResponseEntity<?> createMultiAppointments(@RequestBody MultiAppointmentRequestDTO request) {
        List<Long> petIds = request.getPetIds();
        Long vetId = request.getVetId();
        LocalDateTime dateTime = request.getDateTime();

        List<String> successPets = new ArrayList<>();
        List<String> conflictPets = new ArrayList<>();

        Vet vet = vetService.findById(vetId);

        for (Long petId : petIds) {
            Pet pet = petService.findById(petId);

            boolean slotTaken = appointmentService.existsByVetAndPetAndDateTime(vet, pet, dateTime);

            if (slotTaken) {
                conflictPets.add(pet.getName());
            } else {
                Appointment appointment = new Appointment();
                appointment.setVeterinarian(vet);
                appointment.setPet(pet);
                appointment.setDateTime(dateTime);
                appointment.setStatus(AppointmentStatus.valueOf(request.getStatus()));
                appointmentService.save(appointment);
                successPets.add(pet.getName());
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", successPets);
        response.put("conflict", conflictPets);

        return ResponseEntity.ok(response);
    }


    @GetMapping("/owner/multi/{ownerId}")
    public ResponseEntity<List<MultiAppointmentResponseDTO>> getMultiAppointmentsByOwner(@PathVariable Long ownerId) {
        List<Appointment> appointments = appointmentService.findByPetOwnerId(ownerId); // tất cả appointments owner

        // Gom theo vet + dateTime
        Map<String, List<Appointment>> grouped = new HashMap<>();
        for (Appointment appt : appointments) {
            String key = appt.getVeterinarian().getVetId() + "_" + appt.getDateTime();
            grouped.computeIfAbsent(key, k -> new ArrayList<>()).add(appt);
        }

        List<MultiAppointmentResponseDTO> dtos = new ArrayList<>();
        for (List<Appointment> group : grouped.values()) {
            MultiAppointmentResponseDTO dto = new MultiAppointmentResponseDTO();
            Appointment first = group.get(0);
            dto.setAppointmentId(first.getAppointmentId()); // lấy 1 ID đại diện slot
            dto.setVetId(first.getVeterinarian().getVetId());
            dto.setVetName(first.getVeterinarian().getUser().getName());
            dto.setDateTime(first.getDateTime());
            dto.setStatus(first.getStatus().name());

            List<Long> petIds = new ArrayList<>();
            List<String> petNames = new ArrayList<>();
            for (Appointment appt : group) {
                petIds.add(appt.getPet().getPetId());
                petNames.add(appt.getPet().getName());
            }
            dto.setPetIds(petIds);
            dto.setPetNames(petNames);

            dtos.add(dto);
        }

        return ResponseEntity.ok(dtos);
    }
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<AppointmentResponseDTO>> getAppointmentsByOwner(@PathVariable Long ownerId) {
        List<AppointmentResponseDTO> dtos = appointmentService.getByOwner(ownerId);
        return ResponseEntity.ok(dtos);
    }

    @GetMapping
    public ResponseEntity<List<AppointmentResponseDTO>> getAppointmentsByVet(@RequestParam Long vetsId) {
        Vet vet = vetRepository.findById(vetsId)
                .orElseThrow(() -> new RuntimeException("Vet not found"));

        List<AppointmentResponseDTO> appointments = appointmentRepository.findByVeterinarian(vet)
                .stream()
                .map(AppointmentResponseDTO::fromEntity)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointments);
    }








}
