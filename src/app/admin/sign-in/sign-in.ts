import { Component, OnInit } from '@angular/core';
import { Admin } from '../../services/admin';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IStaff } from '../../interfaces/staff';

export interface Entries {
  name: string;
  position: string;
  department: string;
  timeIn: string;
}

const ELEMENT_DATA: Entries[] = [
  {
    position: 'ST-2651',
    name: 'Amina Bello',
    department: 'Account',
    timeIn: '07:12 AM | 2025-10-28',
  },
  { position: 'ST-1477', name: 'David Obi', department: 'Sales', timeIn: '06:58 AM | 2025-10-28' },
  {
    position: 'ST-2035',
    name: 'Kemi Ayo',
    department: 'Technology',
    timeIn: '07:30 AM | 2025-10-28',
  },
  { position: 'ST-1189', name: 'Michael Ajayi', department: 'HR', timeIn: '06:45 AM | 2025-10-28' },
  { position: 'ST-1024', name: 'John Doe', department: 'Media', timeIn: '07:50 AM | 2025-10-28' },
];

@Component({
  selector: 'app-sign-in',
  standalone: false,
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn implements OnInit {
  displayedColumns: string[] = ['position', 'name', 'department', 'timeIn', 'action'];
  dataSource: Entries[] = [];

  constructor(
    private adminService: Admin,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.adminService.getSignIns().subscribe((res) => {
      this.dataSource = res as Entries[];
    });
  }

  deleteEntry(element: Entries): void {
    // Show confirmation dialog
    if (confirm(`Delete sign-in for ${element.name}?`)) {
      this.adminService.deleteSignIn(element);
      this.snackBar.open('Sign-in record deleted', 'Close', {
        duration: 2000,
        panelClass: ['success-snackbar'],
      });
    }
  }
}
