package com.riwi.proyect_synk.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.riwi.proyect_synk.model.Person;
import com.riwi.proyect_synk.repository.PersonRepository;

@Service
public class PersonService {

    @Autowired
    private PersonRepository personRepository;

    // Obtener todas las personas
    public List<Person> getAllPersons() {
        return personRepository.findAll();
    }

    // Obtener una persona por ID
    public Optional<Person> getPersonById(Long id) {
        return personRepository.findById(id);
    }

    // Crear una nueva persona
    public Person createPerson(Person person) {
        // Validar que el email no exista
        if (personRepository.existsByEmail(person.getEmail())) {
            throw new IllegalArgumentException("El email ya está registrado");
        }
        return personRepository.save(person);
    }

    // Actualizar una persona existente
    public Person updatePerson(Long id, Person personDetails) {
        Person person = personRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Persona no encontrada con id: " + id));

        // Validar que el email no esté en uso por otra persona
        if (!person.getEmail().equals(personDetails.getEmail()) && 
            personRepository.existsByEmail(personDetails.getEmail())) {
            throw new IllegalArgumentException("El email ya está registrado");
        }

        person.setFullName(personDetails.getFullName());
        person.setEmail(personDetails.getEmail());

        return personRepository.save(person);
    }

    // Eliminar una persona
    public void deletePerson(Long id) {
        Person person = personRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Persona no encontrada con id: " + id));
        personRepository.delete(person);
    }
}
