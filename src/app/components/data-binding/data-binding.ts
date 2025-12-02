import { JsonPipe, LowerCasePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule, UpperCasePipe, LowerCasePipe, TitleCasePipe, SlicePipe, JsonPipe],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  courseName: string = 'Angular 20';

  isActive: boolean = false;
  currentDate: Date = new Date();

  rollNo: number = 222;

  minTestLength: number = 5;
  rollNoList: number[] = [101, 102, 103, 104, 105];

  imageUrl = 'https://example.com/photo.png';
  buttonDisabled = false;
  studentName: string = 'OKABBAS';
  isEnrolled: boolean = true;

  studentObj: any = {
    name: 'Chetan',
    city: 'Nagpur',
    state: 'mh',
    contact: {
      pContactNo: '1234567890',
      email: 'chetan@example.com',
    },
  };
  showAlert(): void {
    alert('Button Clicked!');
  }
  constructor() {
    console.log(this.courseName);
    this.courseName = 'Angular 20 - Updated';
    console.log(this.courseName);
    this.courseName = '123';
  }
}
