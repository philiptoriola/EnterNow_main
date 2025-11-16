import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

interface StaffRecord {
  staffId: string;
  name: string;
  department: string;
  signInCount: number;
  latenessCount: number;
  deductions: number;
}

@Component({
  selector: 'app-staff',
  standalone: false,
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff implements OnInit {
  displayedColumns: string[] = [
    'staffId',
    'name',
    'department',
    'signInCount',
    'latenessCount',
    'deductions',
  ];
  dataSource: MatTableDataSource<StaffRecord>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    // Sample data
    const staffRecords: StaffRecord[] = [
      {
        staffId: 'ST-4721',
        name: 'Oluwaseun Johnson',
        department: 'IT',
        signInCount: 45,
        latenessCount: 3,
        deductions: 3000,
      },
      {
        staffId: 'ST-3852',
        name: 'Aminat Bello',
        department: 'HR',
        signInCount: 42,
        latenessCount: 0,
        deductions: 0,
      },
      {
        staffId: 'ST-6193',
        name: 'Chukwudi Okonkwo',
        department: 'Finance',
        signInCount: 40,
        latenessCount: 8,
        deductions: 8000,
      },
      {
        staffId: 'ST-2374',
        name: 'Aisha Mohammed',
        department: 'Marketing',
        signInCount: 43,
        latenessCount: 2,
        deductions: 2000,
      },
      {
        staffId: 'ST-5845',
        name: 'David Ogunlesi',
        department: 'Operations',
        signInCount: 44,
        latenessCount: 5,
        deductions: 5000,
      },
      {
        staffId: 'ST-7126',
        name: 'Chioma Adebayo',
        department: 'IT',
        signInCount: 41,
        latenessCount: 1,
        deductions: 1000,
      },
      {
        staffId: 'ST-4537',
        name: 'Ibrahim Yusuf',
        department: 'Finance',
        signInCount: 39,
        latenessCount: 10,
        deductions: 10000,
      },
      {
        staffId: 'ST-8968',
        name: 'Grace Okafor',
        department: 'HR',
        signInCount: 44,
        latenessCount: 4,
        deductions: 4000,
      },
      {
        staffId: 'ST-3219',
        name: 'Abdul Rahman',
        department: 'Marketing',
        signInCount: 42,
        latenessCount: 2,
        deductions: 2000,
      },
      {
        staffId: 'ST-6480',
        name: 'Blessing Ekeh',
        department: 'Operations',
        signInCount: 45,
        latenessCount: 0,
        deductions: 0,
      },
      {
        staffId: 'ST-5731',
        name: 'Tunde Williams',
        department: 'IT',
        signInCount: 43,
        latenessCount: 7,
        deductions: 7000,
      },
      {
        staffId: 'ST-8942',
        name: 'Fatima Suleiman',
        department: 'HR',
        signInCount: 41,
        latenessCount: 1,
        deductions: 1000,
      },
      {
        staffId: 'ST-2153',
        name: 'Oluwafemi Peters',
        department: 'Finance',
        signInCount: 44,
        latenessCount: 6,
        deductions: 6000,
      },
      {
        staffId: 'ST-7364',
        name: 'Zainab Abdullah',
        department: 'Marketing',
        signInCount: 40,
        latenessCount: 0,
        deductions: 0,
      },
      {
        staffId: 'ST-4595',
        name: 'Emmanuel Akpabio',
        department: 'Operations',
        signInCount: 42,
        latenessCount: 9,
        deductions: 9000,
      },
      {
        staffId: 'ST-3826',
        name: 'Rukayat Adeyemi',
        department: 'IT',
        signInCount: 45,
        latenessCount: 3,
        deductions: 3000,
      },
      {
        staffId: 'ST-6937',
        name: 'Daniel Oladipo',
        department: 'Finance',
        signInCount: 43,
        latenessCount: 2,
        deductions: 2000,
      },
      {
        staffId: 'ST-5248',
        name: 'Elizabeth Nnamdi',
        department: 'HR',
        signInCount: 41,
        latenessCount: 0,
        deductions: 0,
      },
      {
        staffId: 'ST-8159',
        name: 'Musa Ibrahim',
        department: 'Marketing',
        signInCount: 44,
        latenessCount: 8,
        deductions: 8000,
      },
      {
        staffId: 'ST-3460',
        name: 'Victoria Adekunle',
        department: 'Operations',
        signInCount: 42,
        latenessCount: 1,
        deductions: 1000,
      },
      {
        staffId: 'ST-7571',
        name: 'Richard Olayinka',
        department: 'IT',
        signInCount: 40,
        latenessCount: 4,
        deductions: 4000,
      },
      {
        staffId: 'ST-4282',
        name: 'Halima Musa',
        department: 'HR',
        signInCount: 45,
        latenessCount: 0,
        deductions: 0,
      },
      {
        staffId: 'ST-6393',
        name: 'Stephen Okolie',
        department: 'Finance',
        signInCount: 43,
        latenessCount: 5,
        deductions: 5000,
      },
      {
        staffId: 'ST-5704',
        name: 'Amina Babangida',
        department: 'Marketing',
        signInCount: 41,
        latenessCount: 2,
        deductions: 2000,
      },
      {
        staffId: 'ST-8815',
        name: 'George Obasanjo',
        department: 'Operations',
        signInCount: 44,
        latenessCount: 7,
        deductions: 7000,
      },
      {
        staffId: 'ST-3126',
        name: 'Sarah Adeniyi',
        department: 'IT',
        signInCount: 42,
        latenessCount: 0,
        deductions: 0,
      },
      {
        staffId: 'ST-7437',
        name: 'Yusuf Olatunji',
        department: 'Finance',
        signInCount: 40,
        latenessCount: 10,
        deductions: 10000,
      },
      {
        staffId: 'ST-5648',
        name: 'Margaret Okoro',
        department: 'HR',
        signInCount: 45,
        latenessCount: 1,
        deductions: 1000,
      },
      {
        staffId: 'ST-4959',
        name: 'Hassan Ahmed',
        department: 'Marketing',
        signInCount: 43,
        latenessCount: 6,
        deductions: 6000,
      },
      {
        staffId: 'ST-8260',
        name: 'Helen Igwe',
        department: 'Operations',
        signInCount: 41,
        latenessCount: 0,
        deductions: 0,
      },
    ];

    this.dataSource = new MatTableDataSource(staffRecords);
  }

  ngOnInit() {}

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
