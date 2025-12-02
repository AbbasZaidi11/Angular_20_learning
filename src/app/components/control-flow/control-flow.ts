import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrls: ['./control-flow.css'],
})
export class ControlFlow {
  studentList = [
    { name: 'AAA', city: 'Pune', status: true },
    { name: 'BBB', city: 'Mumbai', status: false },
    { name: 'CCC', city: 'Pune', status: false },
    { name: 'DDD', city: 'Nagpur', status: true },
  ];
}
