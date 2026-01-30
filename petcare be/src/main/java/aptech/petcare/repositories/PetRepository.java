package aptech.petcare.repositories;

import aptech.petcare.models.Pet;
import aptech.petcare.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PetRepository extends JpaRepository<Pet, Long> {
    List<Pet> findByOwnerUserId(Long ownerId);
    List<Pet> findByOwner(User owner);
}
