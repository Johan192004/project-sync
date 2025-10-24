package com.riwi.proyect_synk.repository;

import org.springframework.stereotype.Repository;
import com.riwi.proyect_synk.model.Project;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface ProyectRepository extends JpaRepository<Project, Long> {

    List<Project> findByStatus(Project.Status status);
    List<Project> findByNameContaining(String name);

}
