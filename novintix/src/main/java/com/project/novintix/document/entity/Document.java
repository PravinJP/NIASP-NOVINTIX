package com.project.novintix.document.entity;

import com.project.novintix.citizen.entity.Citizen;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "documents")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "citizen_id")
    private Citizen citizen;

    private String passport;

    private String pan;

    private String drivingLicense;

    private String voterId;

    private String addressProof;

}