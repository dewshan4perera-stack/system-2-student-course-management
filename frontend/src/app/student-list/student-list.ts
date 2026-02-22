import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../student'; 
import { Student } from '../student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html', 
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  currentStudent: Student = { fullName: '', email: '', dateOfBirth: '', contactNumber: '' };
  isEdit = false;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void { this.loadStudents(); }

  loadStudents() {
    this.studentService.getStudents().subscribe(data => this.students = data);
  }

  saveStudent() {
    if (this.isEdit && this.currentStudent.studentId) {
      this.studentService.updateStudent(this.currentStudent.studentId, this.currentStudent)
        .subscribe(() => { this.resetForm(); this.loadStudents(); });
    } else {
      this.studentService.addStudent(this.currentStudent)
        .subscribe(() => { this.resetForm(); this.loadStudents(); });
    }
  }

  editStudent(s: Student) {
    this.currentStudent = { ...s };
    this.isEdit = true;
  }

  deleteStudent(id: number | undefined) {
    if (id && confirm('Are you sure?')) {
      this.studentService.deleteStudent(id).subscribe(() => this.loadStudents());
    }
  }

  resetForm() {
    this.currentStudent = { fullName: '', email: '', dateOfBirth: '', contactNumber: '' };
    this.isEdit = false;
  }
}