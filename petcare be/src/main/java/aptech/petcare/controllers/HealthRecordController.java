package aptech.petcare.controllers;

import aptech.petcare.DTO.HealthRecordDTO;
import aptech.petcare.models.HealthRecord;
import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import aptech.petcare.services.HealthRecordService;
import aptech.petcare.services.PetService;
import aptech.petcare.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/health-records")
public class HealthRecordController {

    @Autowired
    private HealthRecordService healthRecordService;

    @Autowired
    private PetService petService;

    @Autowired
    private UserService userService;

    // --- Lấy tất cả HealthRecord của pet ---
    @GetMapping("/pet/{petId}")
    public ResponseEntity<List<HealthRecordDTO>> getRecordsByPet(@PathVariable Long petId) {
        Pet pet = petService.findById(petId);
        List<HealthRecordDTO> dtos = healthRecordService.getByPet(pet);
        return ResponseEntity.ok(dtos);
    }

    // --- Thêm HealthRecord ---
    @PostMapping("/pet/{petId}/add")
    public ResponseEntity<HealthRecordDTO> addHealthRecord(
            @PathVariable Long petId,
            @RequestParam Long vetId,
            @RequestBody HealthRecordDTO dto
    ) {
        try {
            System.out.println("Received DTO: " + dto);
            HealthRecord record = healthRecordService.createRecord(dto, petId, vetId);
            return ResponseEntity.ok(HealthRecordDTO.fromEntity(record));
        } catch (Exception e) {
            e.printStackTrace(); // in stack trace để biết chính xác lỗi
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }




    // --- Cập nhật HealthRecord ---
    @PutMapping("/{recordId}/edit")
    public ResponseEntity<HealthRecordDTO> updateRecord(
            @PathVariable Long recordId,
            @RequestBody HealthRecordDTO dto) {

        HealthRecord record = healthRecordService.updateRecord(recordId, dto);
        return ResponseEntity.ok(HealthRecordDTO.fromEntity(record));
    }

    // --- Xóa HealthRecord ---
    @DeleteMapping("/{recordId}/delete")
    public ResponseEntity<Void> deleteRecord(@PathVariable Long recordId) {
        healthRecordService.deleteRecord(recordId);
        return ResponseEntity.noContent().build();
    }
}
