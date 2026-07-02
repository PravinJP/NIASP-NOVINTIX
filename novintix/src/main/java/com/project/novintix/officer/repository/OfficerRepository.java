package com.project.novintix.officer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * TODO: Repository for Officer
 */
@Repository
public interface OfficerRepository extends JpaRepository<Officer, Long> {

    // TODO: add custom query methods

}
