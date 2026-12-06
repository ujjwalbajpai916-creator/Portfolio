package com.ujjwal.portfolio.entity;

import java.util.List;

/**
 * Domain model representing an academic credential.
 */
public class Education {

    private String degree;
    private String institution;
    private String duration;
    private String status;
    private String description;
    private List<String> highlights;

    public Education() {
    }

    public Education(String degree, String institution, String duration, String status, 
                     String description, List<String> highlights) {
        this.degree = degree;
        this.institution = institution;
        this.duration = duration;
        this.status = status;
        this.description = description;
        this.highlights = highlights;
    }

    public String getDegree() {
        return degree;
    }

    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<String> getHighlights() {
        return highlights;
    }

    public void setHighlights(List<String> highlights) {
        this.highlights = highlights;
    }
}
