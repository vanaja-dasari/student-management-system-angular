import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {

  @Input() student: Student | null = null;

  @Output() saveStudent = new EventEmitter<Student>();
  @Output() cancelEdit = new EventEmitter<void>();

  formData: Student = this.emptyStudent();

  private emptyStudent(): Student {
    return {
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age:  null as unknown as number
    };
  }

  ngOnChanges(): void {
    this.formData = this.student
      ? { ...this.student }
      : this.emptyStudent();
  }

  submitForm(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.saveStudent.emit({
      ...this.formData,
      fullName: this.formData.fullName.trim(),
      email: this.formData.email.trim(),
      course: this.formData.course.trim()
    });

    if (!this.student) {
      this.formData = this.emptyStudent();
      form.resetForm(this.formData);
    }
  }

  cancel(): void {
    this.formData = this.emptyStudent();
    this.cancelEdit.emit();
  }
}