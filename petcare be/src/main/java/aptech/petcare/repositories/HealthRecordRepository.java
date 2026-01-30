package aptech.petcare.repositories;

import aptech.petcare.models.HealthRecord;
import aptech.petcare.models.Pet;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HealthRecordRepository extends JpaRepository<HealthRecord, Long> {
    List<HealthRecord> findByPet(Pet pet);
}
