package com.project.novintix.document.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * TODO: Repository for Document
 */
@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {

    // TODO: add custom query methods

}
