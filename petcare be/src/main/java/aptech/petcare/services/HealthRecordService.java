package aptech.petcare.services;

import aptech.petcare.DTO.HealthRecordDTO;
import aptech.petcare.models.HealthRecord;
import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import aptech.petcare.models.Vet;
import aptech.petcare.repositories.HealthRecordRepository;
import aptech.petcare.repositories.PetRepository;
import aptech.petcare.repositories.VetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class HealthRecordService {

    @Autowired
    private HealthRecordRepository healthRecordRepository;
    @Autowired
    private PetRepository petRepository;
    @Autowired
    private VetRepository vetRepository;

    public List<HealthRecordDTO> getByPet(Pet pet) {
        List<HealthRecord> records = healthRecordRepository.findByPet(pet);
        return records.stream().map(record -> {
            HealthRecordDTO dto = new HealthRecordDTO();
            dto.setRecordId(record.getRecordId());
            dto.setType(record.getType());
            dto.setDescription(record.getDescription());
            dto.setDate(record.getDate());
            dto.setPetId(pet.getPetId());

            if (record.getVet() != null) {
                dto.setVetId(record.getVet().getVetId());
                // Nếu Vet.name null, fallback sang User.name
                String vetName = record.getVet().getName();
                if (vetName == null && record.getVet().getUser() != null) {
                    vetName = record.getVet().getUser().getName();
                }
                dto.setVetName(vetName != null ? vetName : "Unknown");
            }

            return dto;
        }).collect(Collectors.toList());
    }


    public HealthRecord createRecord(HealthRecordDTO dto, Long petId, Long vetId) {
        Pet pet = petRepository.findById(petId)
                .orElseThrow(() -> new RuntimeException("Pet not found"));

        Vet vet = vetRepository.findById(vetId)
                .orElseThrow(() -> new RuntimeException("Vet not found"));

        HealthRecord record = new HealthRecord();
        record.setType(dto.getType()); // chỉ lấy giá trị từ frontend, không ép mặc định

        record.setDescription(dto.getDescription());
        record.setDate(dto.getDate() != null ? dto.getDate() : LocalDate.now());
        record.setPet(pet);
        record.setVet(vet);

        return healthRecordRepository.save(record);
    }




    public HealthRecord updateRecord(Long recordId, HealthRecordDTO dto) {
        HealthRecord record = healthRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("HealthRecord not found"));

        record.setType(dto.getType());
        record.setDescription(dto.getDescription());
        record.setDate(dto.getDate());

        return healthRecordRepository.save(record);
    }

    public void deleteRecord(Long recordId) {
        healthRecordRepository.deleteById(recordId);
    }
}
