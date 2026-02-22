package com.example.system2;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:4200")
public class CourseController {
    
    private final CourseRepository repository;
    
    public CourseController(CourseRepository repository) { 
        this.repository = repository; 
    }

    @GetMapping
    public List<Course> getAll() { 
        return repository.findAll(); 
    }

    @PostMapping
    public Course create(@RequestBody Course course) { 
        return repository.save(course); 
    }
    
    @PutMapping("/{id}")
    public Course update(@PathVariable Integer id, @RequestBody Course course) {
        course.setCourseId(id); 
        return repository.save(course);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        repository.deleteById(id);
    }
}