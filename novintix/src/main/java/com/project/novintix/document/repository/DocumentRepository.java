package com.project.novintix.document.repository;

import com.project.novintix.citizen.entity.Citizen;
import com.project.novintix.document.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DocumentRepository extends JpaRepository<Document, Long> {

    Optional<Document> findByCitizen(Citizen citizen);

}