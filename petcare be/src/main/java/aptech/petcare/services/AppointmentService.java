package aptech.petcare.services;

import aptech.petcare.DTO.AppointmentDTO;
import aptech.petcare.DTO.AppointmentResponseDTO;
import aptech.petcare.enums.AppointmentStatus;
import aptech.petcare.models.Appointment;
import aptech.petcare.models.Pet;
import aptech.petcare.models.Vet;
import aptech.petcare.repositories.AppointmentRepository;
import aptech.petcare.repositories.PetRepository;
import aptech.petcare.repositories.VetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository repo;
    private final AppointmentRepository appointmentRepository;
    private final VetRepository vetRepository;
    private final PetRepository petRepository;

    public Appointment create(Appointment appointment) {
        return repo.save(appointment);
    }
    public Appointment save(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    public boolean existsByVetAndPetAndDateTime(Vet vet, Pet pet, LocalDateTime dateTime) {
        return appointmentRepository.existsByVeterinarianAndPetAndDateTime(vet, pet, dateTime);
    }

    public List<AppointmentDTO> getAppointmentsByVet(Long vetId) {
        return appointmentRepository.findByVeterinarian_VetId(vetId)
                .stream().map(AppointmentDTO::fromEntity)
                .toList();
    }

    public List<AppointmentDTO> getAppointmentsByVetAndDate(Long vetId, String date) {
        LocalDate localDate = LocalDate.parse(date); // yyyy-MM-dd
        LocalDateTime start = localDate.atStartOfDay();
        LocalDateTime end = localDate.plusDays(1).atStartOfDay();

        return appointmentRepository.findByVeterinarian_VetIdAndDateTimeBetween(vetId, start, end)
                .stream().map(AppointmentDTO::fromEntity)
                .toList();
    }
    @Transactional(readOnly = true)
    public List<Appointment> byOwner(Long ownerId) {
        // Dùng đúng method mới của repository
        return repo.findByPetOwnerUserId(ownerId);
    }

    public List<Appointment> findByPetOwnerId(Long ownerId) {
        return appointmentRepository.findByPetOwnerId(ownerId);
    }
    @Transactional(readOnly = true)
    public List<AppointmentResponseDTO> getByOwner(Long ownerId) {
        List<Appointment> appointments = repo.findByPetOwnerUserId(ownerId);

        return appointments.stream()
                .map(AppointmentResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

}
