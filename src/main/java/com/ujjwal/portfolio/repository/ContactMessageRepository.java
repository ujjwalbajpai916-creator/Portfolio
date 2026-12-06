package com.ujjwal.portfolio.repository;

import com.ujjwal.portfolio.entity.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA Repository for managing ContactMessage entities in MySQL.
 */
@Repository
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {

    /**
     * Retrieve all messages ordered by newest first.
     */
    List<ContactMessage> findAllByOrderBySubmittedAtDesc();

    /**
     * Count unread contact inquiries.
     */
    long countByIsReadFalse();
}
