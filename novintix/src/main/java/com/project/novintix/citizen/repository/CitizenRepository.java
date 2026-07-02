package com.project.novintix.citizen.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * TODO: Repository for Citizen
 */
@Repository
public interface CitizenRepository extends JpaRepository<Citizen, Long> {

    // TODO: add custom query methods

}
