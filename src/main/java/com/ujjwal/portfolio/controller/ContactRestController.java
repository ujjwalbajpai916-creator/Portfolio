package com.ujjwal.portfolio.controller;

import com.ujjwal.portfolio.dto.ApiResponse;
import com.ujjwal.portfolio.dto.ContactFormDto;
import com.ujjwal.portfolio.entity.ContactMessage;
import com.ujjwal.portfolio.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST API Controller for asynchronous contact form submissions and queries.
 */
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactRestController {

    private final ContactService contactService;

    @Autowired
    public ContactRestController(ContactService contactService) {
        this.contactService = contactService;
    }

    /**
     * Asynchronous AJAX endpoint to save contact messages to MySQL with validation.
     */
    @PostMapping
    public ResponseEntity<ApiResponse<?>> submitContactForm(
            @Valid @RequestBody ContactFormDto formDto,
            BindingResult bindingResult,
            HttpServletRequest request) {

        if (bindingResult.hasErrors()) {
            Map<String, String> errors = new HashMap<>();
            for (FieldError error : bindingResult.getFieldErrors()) {
                errors.put(error.getField(), error.getDefaultMessage());
            }
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, "Validation failed. Please correct input fields.", errors));
        }

        try {
            String clientIp = getClientIp(request);
            ContactMessage savedMessage = contactService.saveMessage(formDto, clientIp);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Message recorded successfully in MySQL database!", savedMessage));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Failed to persist message: " + ex.getMessage()));
        }
    }

    /**
     * Retrieve all messages stored in MySQL (for developer/admin review).
     */
    @GetMapping("/messages")
    public ResponseEntity<ApiResponse<List<ContactMessage>>> getAllMessages() {
        List<ContactMessage> messages = contactService.getAllMessages();
        return ResponseEntity.ok(ApiResponse.success("Retrieved " + messages.size() + " messages.", messages));
    }

    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null || xfHeader.isEmpty()) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0].trim();
    }
}
