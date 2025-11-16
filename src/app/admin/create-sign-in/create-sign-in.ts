import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { Admin } from '../../services/admin';

@Component({
  selector: 'app-create-sign-in',
  templateUrl: './create-sign-in.html',
  styleUrls: ['./create-sign-in.css'],
  standalone: false,
})
export class CreateSignInComponent implements OnInit {
  signInForm: FormGroup;
  loading = false;
  success = false;
  error = '';

  // Validator for names and departments - only letters, spaces, and hyphens
  nameValidator(): (control: AbstractControl) => ValidationErrors | null {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const validPattern = /^[a-zA-Z\s\-']+$/;
      return validPattern.test(control.value) ? null : { invalidName: true };
    };
  }

  constructor(
    private fb: FormBuilder,
    private adminService: Admin,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<CreateSignInComponent>
  ) {
    // Get current time in HH:mm format
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const currentTime = `${hours}:${minutes}`;

    this.signInForm = this.fb.group({
      // staffNumber is the 4-digit portion; UI shows 'ST-' prefix
      staffNumber: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      firstName: ['', [Validators.required, this.nameValidator()]],
      lastName: ['', [Validators.required, this.nameValidator()]],
      department: ['', [Validators.required, this.nameValidator()]],
      date: [now, Validators.required], // Initialize with current date
      time: [currentTime, Validators.required], // Initialize with current time
    });
  }

  ngOnInit() {}

  onCancel() {
    this.dialogRef.close();
  }

  async onSubmit() {
    if (this.signInForm.invalid) return;

    this.loading = true;
    this.error = '';
    this.success = false;

    try {
      // Build entry in the same shape used by the SignIn table
      let { staffNumber, firstName, lastName, department, date, time } = this.signInForm.value;

      // Capitalize first letter of each name field
      firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
      lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
      department = department.charAt(0).toUpperCase() + department.slice(1).toLowerCase();

      // Build the full staffId using the ST- prefix
      const staffId = `  ST-${String(staffNumber).padStart(4, '0')}`;

      // Combine date (from mat-datepicker) and time (HH:MM) into a single Date
      let formattedTime = '';
      try {
        const base = date instanceof Date ? new Date(date) : new Date(date);
        if (time && typeof time === 'string') {
          const [hhStr, mmStr] = time.split(':');
          const hh = parseInt(hhStr, 10);
          const mm = parseInt(mmStr, 10);
          if (!Number.isNaN(hh)) base.setHours(hh);
          if (!Number.isNaN(mm)) base.setMinutes(mm);
        }
        // Format in 12-hour format: hh:MM AM/PM | YYYY-MM-DD
        const options: Intl.DateTimeFormatOptions = {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        } as any;
        const timePart = base.toLocaleTimeString([], options);
        const datePart = base.toISOString().split('T')[0];
        formattedTime = `${timePart} | ${datePart}`;
      } catch (e) {
        formattedTime = `${date} ${time}`;
      }

      const entry = {
        position: staffId,
        name: `${firstName} ${lastName}`,
        department,
        timeIn: formattedTime,
      };

      // Add to in-memory sign-ins store (updates SignIn table immediately)
      this.adminService.addSignIn(entry);

      // Optionally also post to API for persistence (non-blocking)
      this.adminService
        .createManualSignIn({ staffId, reason: 'manual_entry', notes: `${department}` })
        .toPromise()
        .catch(() => {
          // ignore API failure for now (UI already updated)
        });

      // Show success message
      this.snackBar.open('Sign-in record created successfully in the Sign Ins tab', 'Close', {
        duration: 6000,
        horizontalPosition: 'center',
        verticalPosition: 'top',
        panelClass: ['success-snackbar'],
      });

      // Reset form with current date and time
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const currentTime = `${hours}:${minutes}`;

      this.signInForm.reset({
        date: now,
        time: currentTime,
      });

      // Close the modal after successful submission
      setTimeout(() => {
        this.dialogRef.close();
      }, 1000);
    } catch (err) {
      this.snackBar.open('Failed to create sign-in record', 'Close', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top',
        panelClass: ['error-snackbar'],
      });
    } finally {
      this.loading = false;
    }
  }
}
