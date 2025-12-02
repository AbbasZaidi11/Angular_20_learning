import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit, AfterViewInit, OnDestroy {
  constructor() {
    console.log('Admin component initialized');
    // property initialization or other setup can go here
  }
  ngOnInit(): void {
    console.log('Admin component OnInit lifecycle hook called');
    //api call
    //subscriptions
  }
  ngAfterViewInit(): void {
    console.log('Admin component AfterViewInit lifecycle hook called');
    //DOM interactions
  }
  ngOnDestroy(): void {
    console.log('Admin component OnDestroy lifecycle hook called');
  }
}
