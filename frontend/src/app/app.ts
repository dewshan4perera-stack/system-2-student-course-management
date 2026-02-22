import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { StudentListComponent } from './student-list/student-list';
import { CourseListComponent } from './course-list/course-list';
import { EnrollmentListComponent } from './enrollment-list/enrollment-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    StudentListComponent, 
    CourseListComponent, 
    EnrollmentListComponent
  ],
  template: `
    <nav class="navbar navbar-dark bg-primary shadow-sm mb-4">
      <div class="container">
        <span class="navbar-brand mb-0 h1">Dashboard</span>
        <div class="d-flex">
          <button class="btn btn-outline-light me-2" (click)="view = 'students'">Students</button>
          <button class="btn btn-outline-light me-2" (click)="view = 'courses'">Courses</button>
          <button class="btn btn-outline-light" (click)="view = 'enrollments'">Enrollments</button>
        </div>
      </div>
    </nav>

    <div class="container pb-5">
      <div [ngSwitch]="view">
        <div *ngSwitchCase="'students'">
          <h2 class="mb-4">Student Management</h2>
          <app-student-list></app-student-list>
        </div>
        
        <div *ngSwitchCase="'courses'">
          <h2 class="mb-4">Course Catalogue</h2>
          <app-course-list></app-course-list>
        </div>

        <div *ngSwitchCase="'enrollments'">
          <h2 class="mb-4">Enrollment Records</h2>
          <app-enrollment-list></app-enrollment-list>
        </div>

        <div *ngSwitchDefault>
          <h2 class="mb-4">Student Management</h2>
          <app-student-list></app-student-list>
        </div>
      </div>
    </div>
  `
})
export class AppComponent {
  view: string = 'students';
}