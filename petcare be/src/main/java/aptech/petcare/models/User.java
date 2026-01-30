package aptech.petcare.models;

import aptech.petcare.enums.Role;

import jakarta.persistence.*;

import lombok.*;
import lombok.experimental.FieldNameConstants;


import java.util.HashSet;
import java.util.List;
import java.util.Set;


@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldNameConstants
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    private String name;
    private String email;
    private String phone;
    private String address;
    private String password;

    @ElementCollection(fetch = FetchType.EAGER)
    @Enumerated(EnumType.STRING)
    private Set<Role> roles = new HashSet<>();

    private boolean locked = false;

    // Quan hệ tới Pet (nếu là Pet Owner)
    @OneToMany(mappedBy = "owner", cascade = CascadeType.ALL)
    private List<Pet> pets;

    // Quan hệ tới Appointment (nếu là Pet Owner hoặc Veterinarian)
//    @OneToMany(mappedBy = "owner", cascade = CascadeType.ALL)
//    private List<Appointment> ownerAppointments;


    // Quan hệ tới Animal (nếu là Shelter)
    @OneToMany(mappedBy = "shelter", cascade = CascadeType.ALL)
    private List<Animal> shelterAnimals;
}
