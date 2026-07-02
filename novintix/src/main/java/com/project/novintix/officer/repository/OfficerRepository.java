package com.project.novintix.officer.repository;

import com.project.novintix.auth.entity.User;
import com.project.novintix.officer.entity.Officer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OfficerRepository extends JpaRepository<Officer, Long> {

    Optional<Officer> findByUser(User user);

}