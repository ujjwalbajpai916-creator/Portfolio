package com.ujjwal.portfolio.service;

import com.ujjwal.portfolio.dto.ContactFormDto;
import com.ujjwal.portfolio.entity.ContactMessage;
import com.ujjwal.portfolio.repository.ContactMessageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service implementation for contact messages.
 */
@Service
public class ContactServiceImpl implements ContactService {

    private static final Logger logger = LoggerFactory.getLogger(ContactServiceImpl.class);

    private final ContactMessageRepository contactMessageRepository;

    @Autowired
    public ContactServiceImpl(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    @Transactional
    public ContactMessage saveMessage(ContactFormDto formDto, String ipAddress) {
        logger.info("Saving incoming contact message from: {} <{}>", formDto.getName(), formDto.getEmail());

        ContactMessage message = new ContactMessage(
                formDto.getName().trim(),
                formDto.getEmail().trim(),
                formDto.getSubject().trim(),
                formDto.getMessage().trim(),
                ipAddress
        );

        ContactMessage saved = contactMessageRepository.save(message);
        logger.info("Contact message saved successfully with ID: {}", saved.getId());
        return saved;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ContactMessage> getAllMessages() {
        return contactMessageRepository.findAllByOrderBySubmittedAtDesc();
    }

    @Override
    @Transactional(readOnly = true)
    public ContactMessage getMessageById(Long id) {
        return contactMessageRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Message not found with ID: " + id));
    }

    @Override
    @Transactional
    public void markAsRead(Long id) {
        contactMessageRepository.findById(id).ifPresent(msg -> {
            msg.setIsRead(true);
            contactMessageRepository.save(msg);
        });
    }
}
