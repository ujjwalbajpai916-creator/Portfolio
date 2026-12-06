package com.ujjwal.portfolio.entity;

import java.util.List;

/**
 * Domain model representing an achievement or certification.
 */
public class Certification {

    private String title;
    private String issuer;
    private String date;
    private String credentialId;
    private String verificationUrl;
    private List<String> skills;

    public Certification() {
    }

    public Certification(String title, String issuer, String date, String credentialId, 
                         String verificationUrl, List<String> skills) {
        this.title = title;
        this.issuer = issuer;
        this.date = date;
        this.credentialId = credentialId;
        this.verificationUrl = verificationUrl;
        this.skills = skills;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getIssuer() {
        return issuer;
    }

    public void setIssuer(String issuer) {
        this.issuer = issuer;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getCredentialId() {
        return credentialId;
    }

    public void setCredentialId(String credentialId) {
        this.credentialId = credentialId;
    }

    public String getVerificationUrl() {
        return verificationUrl;
    }

    public void setVerificationUrl(String verificationUrl) {
        this.verificationUrl = verificationUrl;
    }

    public List<String> getSkills() {
        return skills;
    }

    public void setSkills(List<String> skills) {
        this.skills = skills;
    }
}
