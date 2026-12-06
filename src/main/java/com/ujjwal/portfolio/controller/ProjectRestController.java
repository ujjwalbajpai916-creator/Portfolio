package com.ujjwal.portfolio.controller;

import com.ujjwal.portfolio.dto.ApiResponse;
import com.ujjwal.portfolio.entity.Project;
import com.ujjwal.portfolio.service.PortfolioDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST API Controller exposing project data as JSON endpoints.
 */
@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*")
public class ProjectRestController {

    private final PortfolioDataService portfolioDataService;

    @Autowired
    public ProjectRestController(PortfolioDataService portfolioDataService) {
        this.portfolioDataService = portfolioDataService;
    }

    /**
     * Get all featured projects.
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<Project>>> getAllProjects() {
        List<Project> projects = portfolioDataService.getProjects();
        return ResponseEntity.ok(ApiResponse.success("Fetched all portfolio projects", projects));
    }

    /**
     * Get a specific project by its ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Project>> getProjectById(@PathVariable String id) {
        return portfolioDataService.getProjects().stream()
                .filter(p -> p.getId().equalsIgnoreCase(id))
                .findFirst()
                .map(project -> ResponseEntity.ok(ApiResponse.success("Project found", project)))
                .orElse(ResponseEntity.notFound().build());
    }
}
