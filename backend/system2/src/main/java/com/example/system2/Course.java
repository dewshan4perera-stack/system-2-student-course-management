package com.example.system2;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "Course")
@Data
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "CourseId")
    private Integer courseId;

    @Column(name = "CourseName")
    private String courseName;

    @Column(name = "Description")
    private String description;

    @Column(name = "Duration")
    private String duration;

    @Column(name = "Fee")
    private BigDecimal fee;
}