
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/students';

  private studentData = signal<Student[]>([]);

  students = this.studentData.asReadonly();

  // Load all students from PostgreSQL
  loadStudents(): void {

    this.http.get<Student[]>(this.apiUrl).subscribe({
      next: (students) => {
        this.studentData.set(students);
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });

  }

  // Add student
  addStudent(student: Omit<Student, 'id'>): Observable<Student> {

    return this.http.post<Student>(this.apiUrl, student).pipe(
      tap((newStudent) => {
        this.studentData.update(students => [...students, newStudent]);
      })
    );

  }

  // Update student
  updateStudent(updatedStudent: Student): Observable<Student> {

    return this.http.put<Student>(
      `${this.apiUrl}/${updatedStudent.id}`,
      updatedStudent
    ).pipe(
      tap((student) => {
        this.studentData.update(students =>
          students.map(existing =>
            existing.id === student.id ? student : existing
          )
        );
      })
    );

  }

  // Delete student
  deleteStudent(id: number): Observable<void> {

    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.studentData.update(students =>
          students.filter(student => student.id !== id)
        );
      })
    );

  }

}
