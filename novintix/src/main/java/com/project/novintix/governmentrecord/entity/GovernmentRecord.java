package com.project.novintix.governmentrecord.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * TODO: Synced record for a connected service (Passport, PAN, etc.)
 */
@Entity
@Table(name = "government_record")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class GovernmentRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // TODO: add fields

}
