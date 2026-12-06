# ⚡ Ujjwal Bajpai – Personal Portfolio (Java Spring Boot & MySQL)

A world-class, professional, and responsive **Personal Developer Portfolio Web Application** for **Ujjwal Bajpai** built with enterprise **Java Spring Boot**, **Thymeleaf**, and **MySQL**.

---

## 🛠️ Technology Stack

- **Backend Framework**: Java 17+, Spring Boot 3.2.x (Spring MVC, Spring Data JPA, Jakarta Bean Validation)
- **Frontend Template Engine**: Thymeleaf
- **Database**: MySQL 8.x (ACID-compliant persistence) with fallback in-memory H2 support for quick local testing
- **Styling & Design**: Modern Dark Theme with Blue (`#3b82f6`) and Purple (`#8b5cf6`) accents, Custom CSS Flexbox/Grid
- **Animations**: Dynamic Typing Animation, HTML5 Canvas Particle Constellation, CSS Keyframe Transitions
- **Icons**: Font Awesome 6
- **Architecture**: Clean MVC with Controller, Service, Repository, DTO, and Entity tiers

---

## 📂 Project Structure

```
ujjwal-portfolio-springboot/
├── pom.xml                                   # Maven dependencies & build definitions
├── schema.sql                                # MySQL database initialization script
├── mvnw.cmd                                  # Windows Maven Wrapper
├── README.md                                 # Complete documentation & setup instructions
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── ujjwal/
│   │   │           └── portfolio/
│   │   │               ├── PortfolioApplication.java      # Main Spring Boot Runner
│   │   │               │
│   │   │               ├── controller/
│   │   │               │   ├── PortfolioController.java   # Spring MVC Controller (Thymeleaf views)
│   │   │               │   ├── ContactRestController.java # REST API (/api/contact)
│   │   │               │   └── ProjectRestController.java # REST API (/api/projects)
│   │   │               │
│   │   │               ├── entity/
│   │   │               │   ├── ContactMessage.java        # JPA Entity for MySQL 'contact_messages'
│   │   │               │   ├── Project.java               # Domain Model
│   │   │               │   ├── Skill.java                 # Domain Model
│   │   │               │   ├── Education.java             # Domain Model
│   │   │               │   └── Certification.java         # Domain Model
│   │   │               │
│   │   │               ├── dto/
│   │   │               │   ├── ContactFormDto.java        # Form Validation Object (@NotBlank, @Email)
│   │   │               │   └── ApiResponse.java           # Standardized JSON REST Response
│   │   │               │
│   │   │               ├── repository/
│   │   │               │   └── ContactMessageRepository.java # Spring Data JPA Repository
│   │   │               │
│   │   │               ├── service/
│   │   │               │   ├── ContactService.java        # Service Interface
│   │   │               │   ├── ContactServiceImpl.java    # Service Implementation (Transactional)
│   │   │               │   └── PortfolioDataService.java  # Dynamic Profile & Projects Data Provider
│   │   │               │
│   │   │               └── exception/
│   │   │                   └── GlobalExceptionHandler.java # Graceful error handling
│   │   │
│   │   └── resources/
│   │       ├── application.properties                     # MySQL Database Configuration
│   │       ├── application-h2.properties                  # In-Memory H2 Profile for Instant Offline Testing
│   │       ├── static/
│   │       │   ├── css/
│   │       │   │   └── style.css                          # Modern Dark Theme Stylesheet (Blue & Purple)
│   │       │   └── js/
│   │       │       ├── main.js                            # Typing animation, smooth scroll, form AJAX
│   │       │       └── particles.js                       # 3D canvas particle constellation
│   │       └── templates/
│   │           └── index.html                             # Master Dynamic Thymeleaf Page (7 Sections)
```

---

## 🌟 Implemented Website Sections

1. **Home / Hero Section**:
   - Dynamic profile header (`Ujjwal Bajpai`).
   - Animated typewriter effect cycling through developer roles.
   - Interactive Java code terminal preview.
   - Quick action triggers: Explore Projects, Contact Me, and Resume Download.
   - Social channels: GitHub, LinkedIn, and Direct Email.
2. **About Me**:
   - Academic standing at ITM Gwalior (B.Tech CSE, Expected 2028).
   - Core passion for Java enterprise systems, clean architecture, and algorithms.
   - Live counter statistics cards (15+ Projects, 350+ DSA Problems, Class of 2028).
3. **Skills & Technologies**:
   - Categorized cards for **Backend & Java Stack**, **Programming Languages**, **Frontend Technologies**, and **Database & DevOps Tools**.
   - Animated skill progress bars and Font Awesome brand icons.
4. **Featured Projects**:
   - **AI-Powered LLM Application**: Real-time conversational streaming with Large Language Models and Spring Boot.
   - **AirFlow – Airline Management System**: Comprehensive airline booking, seat reservations, and MySQL transaction management.
   - **Student Counselling Services**: Educational guidance and mentor appointment portal.
   - Direct Live Demo and GitHub repository action buttons.
5. **Education**:
   - B.Tech in Computer Science & Engineering at ITM Gwalior (2024 – 2028).
   - Senior Secondary Education (CBSE) in STEM disciplines.
6. **Achievements & Certifications**:
   - Java Full Stack Certification, HackerRank Gold Problem Solving, MySQL Database Design, and Spring Boot Microservices credentials.
7. **Contact Me**:
   - Full Spring Boot form validation with `@NotBlank`, `@Email`, and `@Size`.
   - Saves every submission directly into MySQL (`contact_messages` table).
   - Dual-mode support: Asynchronous AJAX submission (zero reload) and standard Thymeleaf POST fallback with flash alerts.

---

## 🚀 Step-by-Step Setup & Execution

### Option A: Running with MySQL (Recommended)

1. **Start your MySQL Server** (via MySQL Workbench, XAMPP, or command line).
2. **Execute the database initialization script**:
   Open MySQL Workbench or MySQL CLI and run:
   ```sql
   CREATE DATABASE IF NOT EXISTS ujjwal_portfolio_db;
   ```
   *(Optional: Execute `schema.sql` to verify table definitions).*
3. **Configure Database Credentials**:
   Set the environment variables for your MySQL account in PowerShell:
   ```powershell
   $env:DB_USERNAME = "root"
   $env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"
   ```
4. **Run the Application**:
   In PowerShell or Terminal:
   ```powershell
   cd "C:\Users\Asus\.gemini\antigravity\scratch\ujjwal-portfolio-springboot"
   .\mvnw.cmd spring-boot:run
   ```
   *(Or if you have Maven installed globally: `mvn spring-boot:run`)*.

---

### Option B: Quick Testing with In-Memory H2 Database (No MySQL Required)

If you want to test the application instantly without setting up MySQL:
```powershell
cd "C:\Users\Asus\.gemini\antigravity\scratch\ujjwal-portfolio-springboot"
.\mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=h2
```
This boots up an embedded database with zero configuration and provides an interactive H2 console at `http://localhost:8080/h2-console`.

---

### Option C: Opening in IntelliJ IDEA or VS Code

1. **IntelliJ IDEA**:
   - Click **File > Open** and select `C:\Users\Asus\.gemini\antigravity\scratch\ujjwal-portfolio-springboot`.
   - Open `pom.xml` as a project.
   - Locate `src/main/java/com/ujjwal/portfolio/PortfolioApplication.java`.
   - Click the green **Run** button.
2. **VS Code**:
   - Open the folder in VS Code.
   - Ensure the **Extension Pack for Java** and **Spring Boot Tools** extensions are installed.
   - Run `PortfolioApplication.java` via the Run button.

---

## 🌐 Application Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `http://localhost:8080/` | Single-page portfolio website rendered with Thymeleaf |
| `POST` | `http://localhost:8080/contact` | Server-side form submission with redirect & flash messages |
| `GET` | `http://localhost:8080/resume/download` | Downloads formatted developer resume file |
| `POST` | `http://localhost:8080/api/contact` | REST API for asynchronous AJAX contact message saving |
| `GET` | `http://localhost:8080/api/contact/messages` | REST API retrieving all stored inquiries from MySQL |
| `GET` | `http://localhost:8080/api/projects` | REST API retrieving featured projects as JSON |
| `GET` | `http://localhost:8080/api/projects/{id}` | REST API retrieving specific project details |
