package com.ujjwal.portfolio.service;

import com.ujjwal.portfolio.dto.ContactFormDto;
import com.ujjwal.portfolio.entity.ContactMessage;

import java.util.List;

/**
 * Service interface for handling contact message operations.
 */
public interface ContactService {

    /**
     * Validate and persist a new contact form message to MySQL.
     */
    ContactMessage saveMessage(ContactFormDto formDto, String ipAddress);

    /**
     * Retrieve all messages ordered by newest first.
     */
    List<ContactMessage> getAllMessages();

    /**
     * Retrieve a specific message by its ID.
     */
    ContactMessage getMessageById(Long id);

    /**
     * Mark a message as read.
     */
    void markAsRead(Long id);
}
