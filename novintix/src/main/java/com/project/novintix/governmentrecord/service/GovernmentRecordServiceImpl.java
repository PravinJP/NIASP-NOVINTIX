package com.project.novintix.governmentrecord.service;

import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.citizen.repository.CitizenRepository;
import com.project.novintix.governmentrecord.entity.GovernmentRecord;
import com.project.novintix.governmentrecord.repository.GovernmentRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class GovernmentRecordServiceImpl implements GovernmentRecordService {

    private final GovernmentRecordRepository governmentRecordRepository;
    private final CitizenRepository citizenRepository;

    @Override
    public GovernmentRecord getGovernmentRecord(Long citizenId) {

        Citizen citizen = citizenRepository.findById(citizenId)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        return governmentRecordRepository.findByCitizen(citizen)
                .orElseThrow(() -> new RuntimeException("Government record not found"));
    }
}