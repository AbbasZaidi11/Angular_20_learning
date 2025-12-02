import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  myAppVersionName: string = 'V-001';

  http = inject(HttpClient);

  getAllPhotos() {
    return this.http.get('https://jsonplaceholder.typicode.com/photos');
  }
  getAdditionOfTwoNumbers(a: number, b: number): number {
    return a + b;
  }
}
