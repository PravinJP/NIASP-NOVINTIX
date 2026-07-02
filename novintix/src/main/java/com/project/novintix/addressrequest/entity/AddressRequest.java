package com.project.novintix.addressrequest.entity;

import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.enums.RejectionReason;
import com.project.novintix.enums.RequestStatus;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "address_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddressRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "citizen_id")
    private Citizen citizen;

    @Column(length = 500)
    private String oldAddress;

    @Column(length = 500)
    private String newAddress;

    private String reason;

    @Enumerated(EnumType.STRING)
    private RequestStatus status;

    @ElementCollection(targetClass = RejectionReason.class)
    @Enumerated(EnumType.STRING)
    @CollectionTable(
            name = "request_rejection_reasons",
            joinColumns = @JoinColumn(name = "request_id")
    )
    @Column(name = "reason")
    private List<RejectionReason> rejectionReasons;



}