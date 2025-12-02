import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http'; // For making API calls
import { Component, inject } from '@angular/core'; // Component decorator + inject() function
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  ValueChangeEvent,
} from '@angular/forms'; // Reactive Forms
import { Observable } from 'rxjs'; // Observable for async API responses
import { UserService } from '../../user-service';
import { Alert } from '../../reusableComponent/alert/alert';
import { Tabs } from '../../reusableComponent/tabs/tabs';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-user',
  // Standalone component → we list required modules here
  imports: [CommonModule, ReactiveFormsModule, Alert, Tabs, Highlight],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  // --------------------------
  // 1️⃣ Define Reactive Form
  // --------------------------
  // We create a FormGroup with form fields inside (userId, emailId, etc.)
  userForm: FormGroup = new FormGroup({
    userId: new FormControl(0), // Default value = 0
    emailId: new FormControl('', [Validators.required, Validators.email]), // Default empty string
    password: new FormControl('', [Validators.required, Validators.minLength(5)]),
    fullName: new FormControl('', [Validators.required]),
    mobileNo: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(10),
    ]),
  });

  onSelectTab(tabName: string) {
    alert('Selected Tab: ' + tabName);
  }

  // Inject HttpClient using modern Angular DI (inject() instead of constructor)
  http = inject(HttpClient);
  userSrv = inject(UserService);

  // This Observable will store user list from API
  // Async pattern: template will use | async to subscribe automatically
  userList$: Observable<any[]>;

  // Property to track password visibility
  passwordVisible: boolean = false;

  constructor() {
    // GET API call → Returns an Observable of user array
    // We DO NOT subscribe here; Template will handle subscription using async pipe
    const result = this.userSrv.getAdditionOfTwoNumbers(5, 10);
    console.log('Addition Result:', result);
    this.userList$ = this.http.get<any[]>(
      'https://api.freeprojectapi.com/api/GoalTracker/getAllUsers'
    );
  }

  onSaveUser() {
    // STEP 1: Read current form values
    const formValue = this.userForm.value;

    // STEP 2: Hit POST API
    this.http.post('https://api.freeprojectapi.com/api/GoalTracker/register', formValue).subscribe({
      // SUCCESS RESPONSE
      next: (response: any) => {
        alert('User Registered Successfully');
      },

      // ERROR RESPONSE
      error: (erro: any) => {
        alert(erro); // Simple error handling (for now)
      },
    });
  }

  // --------------------------
  // 4️⃣ Edit User → Fill form with selected row data
  // --------------------------
  onEdit(data: any) {
    // Recreating full form with updated values
    // (Better alternative: this.userForm.patchValue(data) — but this is fine for learning)
    this.userForm = new FormGroup({
      userId: new FormControl(data.userId),
      emailId: new FormControl(data.emailId),
      password: new FormControl(data.password),
      fullName: new FormControl(data.fullName),
      mobileNo: new FormControl(data.mobileNo),
    });
  }

  // --------------------------
  // 5️⃣ Update User → PUT API call
  // --------------------------
  onUpdateUser() {
    const formValue = this.userForm.value;

    this.http
      .put(
        `https://api.freeprojectapi.com/api/GoalTracker/updateUser/${formValue.userId}`,
        formValue
      )
      .subscribe({
        next: (response: any) => {
          alert('User Updated Successfully');
          this.resetForm();
        },
        error: (error: any) => {
          alert('Error updating user: ' + error.message);
        },
      });
  }

  // --------------------------
  // 6️⃣ Reset Form → Clear all fields
  // --------------------------
  resetForm() {
    this.userForm = new FormGroup({
      userId: new FormControl(0),
      emailId: new FormControl(''),
      password: new FormControl(''),
      fullName: new FormControl(''),
      mobileNo: new FormControl(''),
    });
  }

  // --------------------------
  // 7️⃣ Delete User → DELETE API call
  // --------------------------
  onDelete(userId: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.http
        .delete(`https://api.freeprojectapi.com/api/GoalTracker/deleteUser/${userId}`)
        .subscribe({
          next: (response: any) => {
            alert('User Deleted Successfully');
            // Refresh the user list
            this.userList$ = this.http.get<any[]>(
              'https://api.freeprojectapi.com/api/GoalTracker/getAllUsers'
            );
          },
          error: (error: any) => {
            alert('Error deleting user: ' + error.message);
          },
        });
    }
  }

  // --------------------------
  // 8️⃣ Track By Function for ngFor performance
  // --------------------------
  trackById(index: number, item: any): any {
    return item.userId || index;
  }

  // --------------------------
  // 9️⃣ Toggle Password Visibility
  // --------------------------
  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }
}
