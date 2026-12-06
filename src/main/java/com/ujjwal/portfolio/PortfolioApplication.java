package com.ujjwal.portfolio;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Entry Point for Ujjwal Bajpai's Spring Boot Portfolio Application.
 * 
 * Technology Stack:
 * - Java 17 / 21 / 24
 * - Spring Boot 3.2.x (Spring MVC, Spring Data JPA)
 * - Thymeleaf Template Engine
 * - MySQL Database Persistence
 */
@SpringBootApplication
public class PortfolioApplication {

    public static void main(String[] args) {
        SpringApplication.run(PortfolioApplication.class, args);
        System.out.println("=================================================");
        System.out.println("🚀 Ujjwal Bajpai Portfolio Started Successfully!");
        System.out.println("🌐 Local URL: http://localhost:8080");
        System.out.println("📡 REST APIs: http://localhost:8080/api/projects");
        System.out.println("=================================================");
    }
}
