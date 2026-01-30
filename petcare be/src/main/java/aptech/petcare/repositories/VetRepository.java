package aptech.petcare.repositories;

import aptech.petcare.models.User;
import aptech.petcare.models.Vet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface VetRepository extends JpaRepository<Vet, Long> {
    Optional<Vet> findByUser(User user);
    Optional<Vet> findByUser_UserId(Long userId);
}
