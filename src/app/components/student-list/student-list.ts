import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  @Input() students: Student[] = [];

  @Output() editStudent = new EventEmitter<Student>();
  @Output() deleteStudent = new EventEmitter<number>();

}