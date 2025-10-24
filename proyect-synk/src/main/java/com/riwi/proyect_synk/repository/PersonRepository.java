package com.riwi.proyect_synk.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.riwi.proyect_synk.model.Person;

@Repository
public interface PersonRepository extends JpaRepository<Person, Long> {
    // Métodos personalizados si se necesitan
    boolean existsByEmail(String email);
}
