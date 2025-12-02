import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alert',
  imports: [NgClass],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class Alert {
  @Input() alertType: string = '';
  @Input() alertMessage: string = '';

  className: string = '';
  ngOnInit(): void {
    if (this.alertType == 'Success') {
      this.className = 'alert-success';
    } else if (this.alertType == 'Error') {
      this.className = 'alert-error';
    } else {
      this.className = 'alert-warning';
    }
  }
}
