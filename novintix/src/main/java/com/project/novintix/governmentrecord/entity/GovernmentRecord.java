package com.project.novintix.governmentrecord.entity;

import com.project.novintix.citizen.entity.Citizen;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "government_records")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GovernmentRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "citizen_id")
    private Citizen citizen;

    @Column(length = 500)
    private String passportAddress;

    @Column(length = 500)
    private String panAddress;

    @Column(length = 500)
    private String drivingLicenseAddress;

    @Column(length = 500)
    private String voterIdAddress;

}