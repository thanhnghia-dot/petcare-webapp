package aptech.petcare.repositories;

import aptech.petcare.models.Appointment;
import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import aptech.petcare.models.Vet;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    // Lấy tất cả appointment theo owner (dựa vào pet.owner.userId)
    List<Appointment> findByPetOwnerUserId(Long ownerId);

    // Lấy tất cả appointment theo vet (dựa vào vet.user.userId)
    List<Appointment> findByVeterinarianUserUserId(Long vetUserId);

    List<Appointment> findByVeterinarian(Vet vet);
    boolean existsByVeterinarian_VetIdAndDateTime(Long vetId, LocalDateTime dateTime);
    boolean existsByVeterinarianAndPetAndDateTime(Vet veterinarian, Pet pet, LocalDateTime dateTime);

    // Lấy tất cả appointment của owner (qua pet)

    @Query("SELECT a FROM Appointment a WHERE a.pet.owner.userId = :ownerId")
    List<Appointment> findByPetOwnerId(@Param("ownerId") Long ownerId);
    List<Appointment> findByVeterinarian_VetId(Long vetId);
    List<Appointment> findByVeterinarian_VetIdAndDateTimeBetween(Long vetId, LocalDateTime start, LocalDateTime end);


}
