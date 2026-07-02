package com.project.novintix.citizen.entity;

import com.project.novintix.auth.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "citizens")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Citizen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String fullName;

    @Column(unique = true)
    private String nationalId;

    private String mobileNumber;

    private String dateOfBirth;

    @Column(length = 500)
    private String currentAddress;

    private boolean profileCompleted;

}