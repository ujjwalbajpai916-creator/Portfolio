-- ========================================================
-- Ujjwal Bajpai Portfolio - MySQL Database Schema
-- Run this script in MySQL Workbench, phpMyAdmin, or MySQL CLI
-- ========================================================

-- Step 1: Create Database
CREATE DATABASE IF NOT EXISTS ujjwal_portfolio_db
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE ujjwal_portfolio_db;

-- Step 2: Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    submitted_at DATETIME NOT NULL,
    ip_address VARCHAR(50),
    is_read BOOLEAN DEFAULT FALSE,
    INDEX idx_submitted_at (submitted_at),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Step 3: Optional Test Insert
INSERT INTO contact_messages (name, email, subject, message, submitted_at, is_read) 
VALUES (
    'Recruiter / HR',
    'recruiter@techcorp.com',
    'Java Full Stack Developer Role',
    'Hi Ujjwal, we were thoroughly impressed by your AirFlow and LLM projects. We would love to discuss an internship opportunity with you.',
    NOW(),
    FALSE
);
