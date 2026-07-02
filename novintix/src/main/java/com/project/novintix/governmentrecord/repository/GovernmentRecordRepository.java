package com.project.novintix.governmentrecord.repository;

import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.governmentrecord.entity.GovernmentRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GovernmentRecordRepository
        extends JpaRepository<GovernmentRecord, Long> {

    Optional<GovernmentRecord> findByCitizen(Citizen citizen);

}