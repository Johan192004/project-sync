package com.riwi.proyect_synk.service;

import com.riwi.proyect_synk.model.Project;
import com.riwi.proyect_synk.repository.ProyectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProyectRepository proyectRepository;

    public ProjectService(ProyectRepository proyectRepository) {
        this.proyectRepository = proyectRepository;
    }

    // CREATE
    public Project saveProject(Project project) {
        return proyectRepository.save(project);
    }

    // READ
    public Project getProjectById(Long id) {
        return proyectRepository.findById(id).orElse(null);
    }

    public List<Project> getAllProjects() {
        return proyectRepository.findAll();
    }

    public List<Project> getProjectsByStatus(Project.Status status) {
        return proyectRepository.findByStatus(status);
    }

    public List<Project> searchProjectsByName(String name) {
        return proyectRepository.findByNameContaining(name);
    }

    // UPDATE
    public Project updateProject(Long id, Project projectDetails) {
        Project project = proyectRepository.findById(id).orElse(null);
        if (project != null) {
            if (projectDetails.getName() != null) {
                project.setName(projectDetails.getName());
            }
            if (projectDetails.getStatus() != null) {
                project.setStatus(projectDetails.getStatus());
            }
            if (projectDetails.getDescription() != null) {
                project.setDescription(projectDetails.getDescription());
            }
            return proyectRepository.save(project);
        }
        return null;
    }

    // DELETE
    public void deleteProjectById(Long id) {
        proyectRepository.deleteById(id);
    }
}
