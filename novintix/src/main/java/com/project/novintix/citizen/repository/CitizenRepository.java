package com.project.novintix.citizen.repository;

import com.project.novintix.auth.entity.User;
import com.project.novintix.citizen.entity.Citizen;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CitizenRepository extends JpaRepository<Citizen, Long> {

    Optional<Citizen> findByUser(User user);

    boolean existsByNationalId(String nationalId);

}