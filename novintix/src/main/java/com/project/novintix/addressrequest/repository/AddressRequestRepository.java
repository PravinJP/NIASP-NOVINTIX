package com.project.novintix.addressrequest.repository;

import com.project.novintix.addressrequest.entity.AddressRequest;
import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.enums.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AddressRequestRepository extends JpaRepository<AddressRequest, Long> {

    List<AddressRequest> findByCitizen(Citizen citizen);

    List<AddressRequest> findByStatus(RequestStatus status);

    Optional<AddressRequest> findByCitizenAndStatus(
            Citizen citizen,
            RequestStatus status
    );

}