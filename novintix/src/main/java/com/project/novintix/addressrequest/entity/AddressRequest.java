package com.project.novintix.addressrequest.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * TODO: Core address change request record
 */
@Entity
@Table(name = "address_request")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AddressRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // TODO: add fields

}
