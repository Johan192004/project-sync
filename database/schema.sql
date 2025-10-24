-- ProjectSync Database Schema
-- MySQL DDL based on JPA entities

-- Drop existing tables if they exist
DROP TABLE IF EXISTS project;
DROP TABLE IF EXISTS person;

-- Create Person table
CREATE TABLE person (
    id BIGINT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_person_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Project table
CREATE TABLE project (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    description TEXT,
    person_id BIGINT,
    PRIMARY KEY (id),
    INDEX idx_project_name (name),
    INDEX idx_project_status (status),
    CONSTRAINT chk_project_status CHECK (status IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED')),
    CONSTRAINT fk_project_person FOREIGN KEY (person_id) REFERENCES person(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional: Sample data for testing
INSERT INTO person (full_name, email) VALUES
    ('John Doe', 'john.doe@example.com'),
    ('Jane Smith', 'jane.smith@example.com'),
    ('Bob Johnson', 'bob.johnson@example.com');

INSERT INTO project (name, status, description) VALUES
    ('ProjectSync Development', 'IN_PROGRESS', 'Building an internal project management tool'),
    ('Mobile App Redesign', 'NOT_STARTED', 'Redesigning the mobile application UI/UX'),
    ('API Documentation', 'COMPLETED', 'Complete documentation of all REST endpoints'),
    ('Database Migration', 'IN_PROGRESS', 'Migrating from MySQL 5.7 to MySQL 8.0'),
    ('Security Audit', 'NOT_STARTED', 'Comprehensive security review of the platform');

-- Update projects with responsible persons
UPDATE project SET person_id = 1 WHERE id = 1;
UPDATE project SET person_id = 2 WHERE id = 2;
UPDATE project SET person_id = 1 WHERE id = 3;
UPDATE project SET person_id = 3 WHERE id = 4;
