package com.project.novintix.officer.service;

import com.project.novintix.addressrequest.dto.AddressRequestResponse;
import com.project.novintix.addressrequest.dto.OfficerDecisionRequest;
import com.project.novintix.addressrequest.entity.AddressRequest;
import com.project.novintix.addressrequest.repository.AddressRequestRepository;
import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.citizen.repository.CitizenRepository;
import com.project.novintix.enums.RequestStatus;
import com.project.novintix.governmentrecord.entity.GovernmentRecord;
import com.project.novintix.governmentrecord.repository.GovernmentRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

import static com.project.novintix.enums.RequestStatus.*;

@Service
@RequiredArgsConstructor
public class OfficerServiceImpl implements OfficerService {

    private final AddressRequestRepository addressRequestRepository;
    private final GovernmentRecordRepository governmentRecordRepository;
    private final CitizenRepository citizenRepository;

    @Override
    public List<AddressRequestResponse> getPendingRequests() {

        return addressRequestRepository.findByStatus(PENDING)
                .stream()
                .map(this::map)
                .toList();
    }

    @Override
    public AddressRequestResponse reviewRequest(
            Long requestId,
            OfficerDecisionRequest request
    ) {

        AddressRequest addressRequest = addressRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        Citizen citizen = addressRequest.getCitizen();

        if (request.isApproved()) {

            // Approve Request
            addressRequest.setStatus(APPROVED);

            // Update Citizen Master Address
            citizen.setCurrentAddress(addressRequest.getNewAddress());
            citizenRepository.save(citizen);

            // Simulate Synchronization
            GovernmentRecord governmentRecord =
                    governmentRecordRepository.findByCitizen(citizen)
                            .orElse(
                                    GovernmentRecord.builder()
                                            .citizen(citizen)
                                            .build()
                            );

            governmentRecord.setPassportAddress(addressRequest.getNewAddress());
            governmentRecord.setPanAddress(addressRequest.getNewAddress());
            governmentRecord.setDrivingLicenseAddress(addressRequest.getNewAddress());
            governmentRecord.setVoterIdAddress(addressRequest.getNewAddress());

            governmentRecordRepository.save(governmentRecord);

        } else {

            // Reject Request
            addressRequest.setStatus(RequestStatus.REJECTED);

            addressRequest.setRejectionReasons(
                    request.getRejectionReasons()
            );

        }

        addressRequestRepository.save(addressRequest);

        return map(addressRequest);

    }

    private AddressRequestResponse map(AddressRequest request) {

        return AddressRequestResponse.builder()
                .requestId(request.getId())
                .oldAddress(request.getOldAddress())
                .newAddress(request.getNewAddress())
                .reason(request.getReason())
                .status(request.getStatus())
                .rejectionReasons(request.getRejectionReasons())
                .build();

    }

}