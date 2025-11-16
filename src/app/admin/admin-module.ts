import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Report } from './report/report';
import { SignIn } from './sign-in/sign-in';
import { Staff } from './staff/staff';
import { LogIn } from './log-in/log-in';
import { MaterialModule } from '../material/material-module';
import { ɵInternalFormsSharedModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { AdminSideNav } from './layout/admin-side-nav/admin-side-nav';
import { AdminHeader } from './layout/admin-header/admin-header';
import { CreateSignInComponent } from './create-sign-in/create-sign-in';

@NgModule({
  declarations: [
    Dashboard,
    Report,
    SignIn,
    Staff,
    LogIn,
    AdminLayout,
    AdminSideNav,
    AdminHeader,
    CreateSignInComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    ɵInternalFormsSharedModule,
  ],
})
export class AdminModule {}
