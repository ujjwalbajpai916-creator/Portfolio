package com.ujjwal.portfolio.entity;

import java.util.List;

/**
 * Domain model representing a featured software project.
 */
public class Project {

    private String id;
    private String title;
    private String category;
    private String description;
    private String fullDescription;
    private List<String> techStack;
    private List<String> keyFeatures;
    private String githubUrl;
    private String liveDemoUrl;
    private String imageUrl;
    private boolean featured;

    public Project() {
    }

    public Project(String id, String title, String category, String description, 
                   String fullDescription, List<String> techStack, List<String> keyFeatures, 
                   String githubUrl, String liveDemoUrl, String imageUrl, boolean featured) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.fullDescription = fullDescription;
        this.techStack = techStack;
        this.keyFeatures = keyFeatures;
        this.githubUrl = githubUrl;
        this.liveDemoUrl = liveDemoUrl;
        this.imageUrl = imageUrl;
        this.featured = featured;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getFullDescription() {
        return fullDescription;
    }

    public void setFullDescription(String fullDescription) {
        this.fullDescription = fullDescription;
    }

    public List<String> getTechStack() {
        return techStack;
    }

    public void setTechStack(List<String> techStack) {
        this.techStack = techStack;
    }

    public List<String> getKeyFeatures() {
        return keyFeatures;
    }

    public void setKeyFeatures(List<String> keyFeatures) {
        this.keyFeatures = keyFeatures;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public String getLiveDemoUrl() {
        return liveDemoUrl;
    }

    public void setLiveDemoUrl(String liveDemoUrl) {
        this.liveDemoUrl = liveDemoUrl;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public boolean isFeatured() {
        return featured;
    }

    public void setFeatured(boolean featured) {
        this.featured = featured;
    }
}
