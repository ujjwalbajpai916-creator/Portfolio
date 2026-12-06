package com.ujjwal.portfolio.service;

import com.ujjwal.portfolio.entity.Certification;
import com.ujjwal.portfolio.entity.Education;
import com.ujjwal.portfolio.entity.Project;
import com.ujjwal.portfolio.entity.Skill;
import org.springframework.stereotype.Service;

import java.util.*;

/**
 * Service that encapsulates Ujjwal Bajpai's profile, skills, projects, and education data.
 */
@Service
public class PortfolioDataService {

    public Map<String, Object> getProfileData() {
        Map<String, Object> profile = new LinkedHashMap<>();
        profile.put("name", "Ujjwal Bajpai");
        profile.put("role", "Java Full Stack Developer");
        profile.put("college", "Institute of Technology and Management (ITM), Gwalior");
        profile.put("degree", "B.Tech in Computer Science & Engineering");
        profile.put("graduationYear", "2028");
        profile.put("location", "Gwalior, Madhya Pradesh, India");
        profile.put("email", "ujjwalbajpai916@gmail.com");
        profile.put("github", "https://github.com/ujjwalbajpai916-creator");
        profile.put("linkedin", "https://linkedin.com/in/ujjwal-bajpai");
        profile.put("bio", "I engineer robust, production-ready web applications by combining enterprise Java Spring Boot backend architectures with dynamic, interactive frontend interfaces.");
        profile.put("aboutMe", "I am a Computer Science Engineering student at ITM Gwalior with a dedicated focus on Java enterprise systems, relational database modeling in MySQL, and modern web application development. Passionate about writing clean, maintainable code, solving algorithmic challenges, and building impactful full-stack software solutions.");
        return profile;
    }

    public List<Project> getProjects() {
        List<Project> projects = new ArrayList<>();

        // 1. AI-Powered LLM Application
        projects.add(new Project(
                "ai-llm-app",
                "AI-Powered LLM Application",
                "AI & Full Stack",
                "An intelligent natural language processing web platform powered by Large Language Models, featuring context-aware prompt processing, conversational AI streaming, and intelligent search synthesis.",
                "Architected using Java Spring Boot and RESTful endpoints to coordinate LLM API interactions. Features streaming response tokens, custom system prompts, contextual memory buffering, and a responsive dark-themed UI.",
                Arrays.asList("Java", "Spring Boot", "OpenAI API", "REST APIs", "Thymeleaf", "JavaScript"),
                Arrays.asList(
                        "Real-time conversational streaming with low latency",
                        "Prompt engineering and contextual conversation memory",
                        "Custom query templates and automated content generation",
                        "Secure API key management and backend request throttling"
                ),
                "https://github.com/ujjwalbajpai916-creator/ai-llm-app",
                "https://github.com/ujjwalbajpai916-creator",
                "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
                true
        ));

        // 2. AirFlow – Airline Management System
        projects.add(new Project(
                "airflow",
                "AirFlow – Airline Management System",
                "Enterprise Full Stack",
                "A robust airline booking and flight operations suite featuring real-time flight lookup, interactive seat reservation, passenger authentication, and transactional MySQL database integration.",
                "Built with Spring Boot MVC architecture, Hibernate/JPA, and MySQL. Implements ACID-compliant booking workflows, passenger manifest generation, ticket status verification, and role-based administrative consoles.",
                Arrays.asList("Java", "Spring Boot", "MySQL", "Spring Data JPA", "Thymeleaf", "HTML/CSS"),
                Arrays.asList(
                        "Real-time flight schedule queries with origin and destination filters",
                        "Interactive visual seat selection grid with availability locking",
                        "ACID-compliant MySQL transaction management for ticket bookings",
                        "Automated e-ticket confirmation and booking history portal"
                ),
                "https://github.com/ujjwalbajpai916-creator/airflow-fullstack",
                "https://airflow-fullstack-lupf.onrender.com",
                "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
                true
        ));

        // 3. Student Counselling Services
        projects.add(new Project(
                "student-counselling",
                "Student Counselling Services",
                "Full Stack Web App",
                "An all-in-one educational guidance and counseling appointment management portal designed to connect students with academic and career mentors through automated slot booking.",
                "Engineered with Spring Boot, Spring Security, and MySQL database. Streamlines student-mentor matchmaking, confidential feedback submission, notification triggers, and counselor availability schedules.",
                Arrays.asList("Java", "Spring Boot", "MySQL", "Thymeleaf", "Spring Data JPA", "Bootstrap"),
                Arrays.asList(
                        "Student & counselor registration and profile management",
                        "Appointment calendar scheduler with conflict prevention",
                        "Confidential student notes and counseling session logs",
                        "Email notifications and automated session status updates"
                ),
                "https://github.com/ujjwalbajpai916-creator/student-counselling-system",
                "https://github.com/ujjwalbajpai916-creator",
                "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
                true
        ));

        return projects;
    }

    public Map<String, List<Skill>> getCategorizedSkills() {
        Map<String, List<Skill>> skillsMap = new LinkedHashMap<>();

        // Backend
        skillsMap.put("Backend & Java Stack", Arrays.asList(
                new Skill("Java (Core & Advanced)", "Backend", "fa-brands fa-java", 92, "Primary"),
                new Skill("Spring Boot", "Backend", "fa-solid fa-leaf", 88, "Advanced"),
                new Skill("Spring MVC & REST APIs", "Backend", "fa-solid fa-network-wired", 90, "Advanced"),
                new Skill("Spring Data JPA & Hibernate", "Backend", "fa-solid fa-database", 86, "Proficient"),
                new Skill("Node.js & Express.js", "Backend", "fa-brands fa-node-js", 80, "Familiar")
        ));

        // Programming
        skillsMap.put("Programming Languages", Arrays.asList(
                new Skill("Java", "Languages", "fa-brands fa-java", 92, "Expert"),
                new Skill("C++", "Languages", "fa-solid fa-code", 85, "DSA & Core"),
                new Skill("Python", "Languages", "fa-brands fa-python", 80, "Scripting/AI"),
                new Skill("JavaScript (ES6+)", "Languages", "fa-brands fa-js", 86, "Modern Web")
        ));

        // Frontend
        skillsMap.put("Frontend Technologies", Arrays.asList(
                new Skill("Thymeleaf", "Frontend", "fa-solid fa-code-branch", 90, "Templating"),
                new Skill("HTML5 & Semantic UI", "Frontend", "fa-brands fa-html5", 95, "Expert"),
                new Skill("CSS3 & Animations", "Frontend", "fa-brands fa-css3-alt", 90, "Advanced"),
                new Skill("JavaScript & DOM", "Frontend", "fa-brands fa-square-js", 88, "Advanced"),
                new Skill("Tailwind CSS", "Frontend", "fa-solid fa-palette", 85, "Responsive")
        ));

        // Databases & Tools
        skillsMap.put("Database & DevOps Tools", Arrays.asList(
                new Skill("MySQL", "Database", "fa-solid fa-server", 88, "Relational"),
                new Skill("MongoDB", "Database", "fa-solid fa-cubes", 80, "NoSQL"),
                new Skill("Git & GitHub", "Tools", "fa-brands fa-github", 90, "Version Control"),
                new Skill("Apache Maven", "Tools", "fa-solid fa-box-open", 88, "Build Automation"),
                new Skill("Postman", "Tools", "fa-solid fa-paper-plane", 86, "API Testing")
        ));

        return skillsMap;
    }

    public List<Education> getEducationList() {
        List<Education> list = new ArrayList<>();
        list.add(new Education(
                "B.Tech in Computer Science & Engineering",
                "Institute of Technology and Management (ITM), Gwalior",
                "2024 – 2028",
                "Currently Pursuing (Expected Graduation: 2028)",
                "Comprehensive undergraduate program covering enterprise software engineering, database architectures, algorithmic problem solving, and modern computer systems.",
                Arrays.asList(
                        "Core coursework: Data Structures, Algorithms, OOP in Java, Database Management Systems",
                        "Specialized focus on Java Enterprise Architecture and Spring Framework",
                        "Active participant in technical coding hackathons and competitive programming"
                )
        ));
        list.add(new Education(
                "Senior Secondary Education (Class XII)",
                "Central Board of Secondary Education (CBSE)",
                "2022 – 2024",
                "Completed with Distinction",
                "Majored in Mathematics, Physics, Chemistry, and Computer Science. Built foundational logic in C++ and algorithmic programming.",
                Arrays.asList(
                        "Excellence in STEM disciplines with high analytical rigor",
                        "Developed early foundational programming projects"
                )
        ));
        return list;
    }

    public List<Certification> getCertifications() {
        List<Certification> certs = new ArrayList<>();
        certs.add(new Certification(
                "Java Full Stack Development",
                "Professional Engineering Credential",
                "2024",
                "CERT-JFS-916",
                "https://github.com/ujjwalbajpai916-creator",
                Arrays.asList("Java", "Spring Boot", "MySQL", "REST APIs", "Thymeleaf")
        ));
        certs.add(new Certification(
                "HackerRank Problem Solving (Gold Badge)",
                "HackerRank",
                "2024",
                "HR-JAVA-SOLV",
                "https://www.hackerrank.com",
                Arrays.asList("Data Structures", "Java OOP", "Algorithms")
        ));
        certs.add(new Certification(
                "Relational Database Design & MySQL",
                "Database Academy",
                "2024",
                "RDBMS-SQL-2024",
                "https://github.com/ujjwalbajpai916-creator",
                Arrays.asList("MySQL", "ACID Transactions", "Indexing")
        ));
        certs.add(new Certification(
                "Spring Boot Microservices & Cloud Architecture",
                "Enterprise Learning Center",
                "2024",
                "SPRING-BOOT-MC",
                "https://github.com/ujjwalbajpai916-creator",
                Arrays.asList("Spring Boot", "Microservices", "JPA")
        ));
        return certs;
    }
}
