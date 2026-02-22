import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnrollmentService } from '../enrollment';
import { StudentService } from '../student';
import { CourseService } from '../course';
import { Enrollment } from '../enrollment.model';
import { Student } from '../student.model';
import { Course } from '../course.model';

@Component({
  selector: 'app-enrollment-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollment-list.html'
})
export class EnrollmentListComponent implements OnInit {
  enrollments: Enrollment[] = [];
  students: Student[] = [];
  courses: Course[] = [];
  
  currentEnrollment: any = { 
    student: { studentId: null }, 
    course: { courseId: null }, 
    enrollmentDate: new Date().toISOString().split('T')[0] 
  };
  
  isEdit = false;

  constructor(
    private enrollmentService: EnrollmentService,
    private studentService: StudentService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.studentService.getStudents().subscribe(data => this.students = data);
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  loadData() {
    this.enrollmentService.getEnrollments().subscribe(data => this.enrollments = data);
  }

  saveEnrollment() {
    if (this.isEdit) {
      this.enrollmentService.updateEnrollment(this.currentEnrollment.enrollmentId, this.currentEnrollment)
        .subscribe(() => { this.resetForm(); this.loadData(); });
    } else {
      this.enrollmentService.addEnrollment(this.currentEnrollment)
        .subscribe(() => { this.resetForm(); this.loadData(); });
    }
  }

  deleteEnrollment(id: number | undefined) {
    if (id && confirm('Delete this enrollment?')) {
      this.enrollmentService.deleteEnrollment(id).subscribe(() => this.loadData());
    }
  }

  resetForm() {
    this.currentEnrollment = { 
      student: { studentId: null }, 
      course: { courseId: null }, 
      enrollmentDate: new Date().toISOString().split('T')[0] 
    };
    this.isEdit = false;
  }
}