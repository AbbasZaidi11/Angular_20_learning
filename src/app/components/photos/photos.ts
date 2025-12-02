import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../user-service';

@Component({
  selector: 'app-photos',
  imports: [FormsModule], // imported when we need ngModel
  templateUrl: './photos.html',
  styleUrl: './photos.css',
})
export class Photos implements OnInit {
  photosList: any[] = [];
  http = inject(HttpClient);

  newPhoto: any = { albumId: 0, id: 0, title: '', url: '', thumbnailUrl: '' };

  constructor(private userSr: UserService) {
    const sum = this.userSr.getAdditionOfTwoNumbers(20, 30);
    console.log('Sum from UserService:', sum);
  }

  ngOnInit(): void {
    debugger;
    this.getAllPhotos();
  }
  getAllPhotos() {
    this.userSr.getAllPhotos().subscribe({
      next: (res: any) => {
        this.photosList = res;
      },
    });
  }
  onSavePhoto() {
    this.http
      .post('https://jsonplaceholder.typicode.com/photos', this.newPhoto)
      .subscribe((result: any) => {
        alert('API Called Successfully ');
      });
  }
  onEdit(photo: any) {
    this.newPhoto = photo;
  }
  onUpdatePhoto() {
    this.http
      .put('https://jsonplaceholder.typicode.com/photos/' + this.newPhoto.id, this.newPhoto)
      .subscribe((result: any) => {
        alert('Photo Updated Successfully');
      });
  }
  onDeletePhoto(photoId: number) {
    const isDelete = confirm('Are you sure you want to Delete ?');
    if (isDelete == true) {
      this.http
        .delete('https://jsonplaceholder.typicode.com/photos/' + photoId)
        .subscribe((result: any) => {
          alert('Photo Deleted Successfully');
        });
    }
  }
}
