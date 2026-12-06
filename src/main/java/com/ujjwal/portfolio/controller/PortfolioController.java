package com.ujjwal.portfolio.controller;

import com.ujjwal.portfolio.dto.ContactFormDto;
import com.ujjwal.portfolio.service.ContactService;
import com.ujjwal.portfolio.service.PortfolioDataService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.nio.charset.StandardCharsets;

/**
 * Spring MVC Controller handling views and Thymeleaf template rendering.
 */
@Controller
public class PortfolioController {

    private final PortfolioDataService portfolioDataService;
    private final ContactService contactService;

    @Autowired
    public PortfolioController(PortfolioDataService portfolioDataService, ContactService contactService) {
        this.portfolioDataService = portfolioDataService;
        this.contactService = contactService;
    }

    /**
     * Renders the single-page portfolio homepage with all dynamic models injected.
     */
    @GetMapping("/")
    public String showHomePage(Model model) {
        populatePortfolioModel(model);
        if (!model.containsAttribute("contactForm")) {
            model.addAttribute("contactForm", new ContactFormDto());
        }
        return "index";
    }

    /**
     * Handles traditional Thymeleaf form POST submission with server-side validation.
     */
    @PostMapping("/contact")
    public String handleContactSubmit(
            @Valid @ModelAttribute("contactForm") ContactFormDto formDto,
            BindingResult bindingResult,
            HttpServletRequest request,
            RedirectAttributes redirectAttributes,
            Model model) {

        if (bindingResult.hasErrors()) {
            populatePortfolioModel(model);
            model.addAttribute("hasFormErrors", true);
            return "index";
        }

        try {
            String clientIp = getClientIp(request);
            contactService.saveMessage(formDto, clientIp);
            redirectAttributes.addFlashAttribute("successMessage", 
                    "Thank you, " + formDto.getName() + "! Your message has been safely recorded in our database. I will reply soon.");
        } catch (Exception ex) {
            redirectAttributes.addFlashAttribute("errorMessage", 
                    "An unexpected error occurred while saving your message. Please try again or email directly.");
        }

        return "redirect:/#contact";
    }

    /**
     * Downloadable Developer Resume Endpoint.
     */
    @GetMapping("/resume/download")
    public ResponseEntity<Resource> downloadResume() {
        String resumeContent = """
                =======================================================
                UJJWAL BAJPAI - JAVA FULL STACK DEVELOPER
                =======================================================
                Location: Gwalior, Madhya Pradesh, India
                Email: ujjwalbajpai916@gmail.com
                GitHub: https://github.com/ujjwalbajpai916-creator
                LinkedIn: https://linkedin.com/in/ujjwal-bajpai
                
                SUMMARY:
                Computer Science Engineering student at ITM Gwalior (Graduation: 2028).
                Specializing in Java, Spring Boot, Spring Data JPA, MySQL, and dynamic Thymeleaf/React web applications.
                
                EDUCATION:
                - B.Tech in Computer Science & Engineering (2024 - 2028)
                  Institute of Technology and Management (ITM), Gwalior
                
                TECHNICAL SKILLS:
                - Languages: Java (Core & Advanced), C++, Python, JavaScript (ES6+)
                - Frameworks: Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs
                - Frontend: Thymeleaf, HTML5, CSS3, JavaScript, Tailwind CSS
                - Databases: MySQL (Schema design, Indexing, Transactions), MongoDB
                - Tools: Git, GitHub, Apache Maven, Postman, VS Code, IntelliJ IDEA
                
                PROJECTS:
                1. AI-Powered LLM Application
                   - Natural language conversational streaming app using Spring Boot and LLM APIs.
                   - GitHub: https://github.com/ujjwalbajpai916-creator/ai-llm-app
                
                2. AirFlow - Airline Management System
                   - End-to-end flight booking, seat selection, and MySQL transactional data handling.
                   - Live Demo: https://airflow-fullstack-lupf.onrender.com
                   - GitHub: https://github.com/ujjwalbajpai916-creator/airflow-fullstack
                
                3. Student Counselling Services
                   - Educational guidance and appointment management platform.
                   - GitHub: https://github.com/ujjwalbajpai916-creator/student-counselling-system
                
                ACHIEVEMENTS:
                - HackerRank Problem Solving & Java Gold Badge
                - Solved 350+ Data Structures & Algorithms challenges
                =======================================================
                """;

        ByteArrayResource resource = new ByteArrayResource(resumeContent.getBytes(StandardCharsets.UTF_8));

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"Ujjwal_Bajpai_Resume.txt\"")
                .contentType(MediaType.TEXT_PLAIN)
                .contentLength(resource.contentLength())
                .body(resource);
    }

    private void populatePortfolioModel(Model model) {
        model.addAttribute("profile", portfolioDataService.getProfileData());
        model.addAttribute("projects", portfolioDataService.getProjects());
        model.addAttribute("skillsMap", portfolioDataService.getCategorizedSkills());
        model.addAttribute("educationList", portfolioDataService.getEducationList());
        model.addAttribute("certifications", portfolioDataService.getCertifications());
    }

    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null || xfHeader.isEmpty()) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0].trim();
    }
}
