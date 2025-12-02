import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute',
  imports: [NgClass, NgStyle],
  templateUrl: './attribute.html',
  styleUrl: './attribute.css',
})
export class Attribute {
  studentList = [
    { name: 'AAA', city: 'Pune', status: true },
    { name: 'BBB', city: 'Mumbai', status: false },
    { name: 'CCC', city: 'Delhi', status: true },
    { name: 'DDD', city: 'Bangalore', status: false },
  ];
  themeClass: string = 'bg-success';

  textColor: string = 'red';

  myCss: any = {
    'background-color': 'yellow',
    color: 'white',
    'font-size': '40px',
  };
}
