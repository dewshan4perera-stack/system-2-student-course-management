package com.example.system2;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Student")
@Data
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer studentId;
    
    private String fullName;
    private String email;
    private LocalDate dateOfBirth;
    private String contactNumber;
}