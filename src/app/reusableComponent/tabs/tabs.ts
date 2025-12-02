import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-tabs',
  imports: [],
  templateUrl: './tabs.html',
  styleUrl: './tabs.css',
})
export class Tabs {
  // 📥 @Input() - Receives data FROM parent component
  // This allows parent to send data TO this child component
  // Usage in parent: <app-tabs [tabList]="myArray">
  @Input() tabList: string[] = [];

  // 📤 @Output() - Sends data TO parent component
  // EventEmitter is a BUILT-IN Angular class (like a radio transmitter)
  // onTabChange = EventEmitter OBJECT (NOT a function)
  // <string> means we will emit/send string type data
  // Usage in parent: <app-tabs (onTabChange)="parentFunction($event)">
  @Output() onTabChange = new EventEmitter<string>();

  // 🔄 CUSTOM function that uses the EventEmitter object
  // When called, it broadcasts/emits data to parent component
  onTabSelect(tabName: string) {
    // .emit() is a BUILT-IN method of EventEmitter
    // This sends 'tabName' to parent component via $event
    this.onTabChange.emit(tabName);
    //     ↑ object    ↑ method  ↑ data sent to parent
  }
}
