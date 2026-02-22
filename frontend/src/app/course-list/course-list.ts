import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../course';
import { Course } from '../course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  currentCourse: Course = { courseName: '', description: '', duration: '', fee: 0 };
  isEdit = false;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void { this.loadCourses(); }

  loadCourses() {
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  saveCourse() {
    if (this.isEdit && this.currentCourse.courseId) {
      this.courseService.updateCourse(this.currentCourse.courseId, this.currentCourse)
        .subscribe(() => { this.resetForm(); this.loadCourses(); });
    } else {
      this.courseService.addCourse(this.currentCourse)
        .subscribe(() => { this.resetForm(); this.loadCourses(); });
    }
  }

  editCourse(c: Course) {
    this.currentCourse = { ...c };
    this.isEdit = true;
  }

  deleteCourse(id: number | undefined) {
    if (id && confirm('Are you sure you want to delete this course?')) {
      this.courseService.deleteCourse(id).subscribe(() => this.loadCourses());
    }
  }

  resetForm() {
    this.currentCourse = { courseName: '', description: '', duration: '', fee: 0 };
    this.isEdit = false;
  }
}