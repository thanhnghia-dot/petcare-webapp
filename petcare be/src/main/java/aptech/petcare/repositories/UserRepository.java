package aptech.petcare.repositories;


import aptech.petcare.enums.Role;
import aptech.petcare.models.User;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;



@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByPhone(String phone);
    List<User> findByRolesContaining(Role role);
    List<User> findAllByRoles(Role role);

}

