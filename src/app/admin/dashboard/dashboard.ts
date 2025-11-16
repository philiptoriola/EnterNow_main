import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CreateSignInComponent } from '../create-sign-in/create-sign-in';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(public dialog: MatDialog) {}

  openCreateSignInModal() {
    this.dialog.open(CreateSignInComponent, {
      width: '600px',
      maxHeight: '90vh',
      disableClose: false,
    });
  }
}
