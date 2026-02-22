package com.example.system2;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin(origins = "http://localhost:4200")
public class EnrollmentController {

    private final EnrollmentRepository repository;

    public EnrollmentController(EnrollmentRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Enrollment> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Enrollment create(@RequestBody Enrollment enrollment) {
        return repository.save(enrollment);
    }

    @PutMapping("/{id}")
    public Enrollment update(@PathVariable Integer id, @RequestBody Enrollment enrollment) {
        enrollment.setEnrollmentId(id);
        return repository.save(enrollment);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        repository.deleteById(id);
    }
}