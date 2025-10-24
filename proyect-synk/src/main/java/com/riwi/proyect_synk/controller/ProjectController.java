package com.riwi.proyect_synk.controller;

import com.riwi.proyect_synk.model.Project;
import com.riwi.proyect_synk.service.ProjectService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Project> createProject(@RequestBody Project project) {
        Project createdProject = projectService.saveProject(project);
        // Versión anterior:
        // return new ResponseEntity<>(createdProject, HttpStatus.CREATED);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdProject);
    }

    // READ - Obtener todos los proyectos
    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects() {
        List<Project> projects = projectService.getAllProjects();
        // Versión anterior:
        // return new ResponseEntity<>(projects, HttpStatus.OK);
        return ResponseEntity.ok(projects);
    }

    // READ - Obtener un proyecto por ID
    @GetMapping("/{id}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        Project project = projectService.getProjectById(id);
        // Versión anterior:
        // if (project != null) {
        //     return new ResponseEntity<>(project, HttpStatus.OK);
        // }
        // return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        return project != null ? ResponseEntity.ok(project) : ResponseEntity.notFound().build();
    }

    // READ - Buscar proyectos por estado
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Project>> getProjectsByStatus(@PathVariable Project.Status status) {
        List<Project> projects = projectService.getProjectsByStatus(status);
        // Versión anterior:
        // return new ResponseEntity<>(projects, HttpStatus.OK);
        return ResponseEntity.ok(projects);
    }

    // READ - Buscar proyectos por nombre
    @GetMapping("/search")
    public ResponseEntity<List<Project>> searchProjectsByName(@RequestParam String name) {
        List<Project> projects = projectService.searchProjectsByName(name);
        // Versión anterior:
        // return new ResponseEntity<>(projects, HttpStatus.OK);
        return ResponseEntity.ok(projects);
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project projectDetails) {
        Project updatedProject = projectService.updateProject(id, projectDetails);
        // Versión anterior:
        // if (updatedProject != null) {
        //     return new ResponseEntity<>(updatedProject, HttpStatus.OK);
        // }
        // return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        return updatedProject != null ? ResponseEntity.ok(updatedProject) : ResponseEntity.notFound().build();
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectService.deleteProjectById(id);
        // Versión anterior:
        // return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        return ResponseEntity.noContent().build();
    }
}
