import { Student } from './student.model';
import { Course } from './course.model';

export interface Enrollment {
    enrollmentId?: number;
    student: Student;
    course: Course;
    enrollmentDate: string;
}