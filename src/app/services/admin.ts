import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { IStaff } from '../interfaces/staff';

@Injectable({
  providedIn: 'root',
})
export class Admin {
  private apiUrl = 'https://jsonplaceholder.typicode.com'; 
  private storageKey = 'enterNow.signIns';

  private initialSignIns = [
    {
      position: 'ST-2651',
      name: 'Amina Bello',
      department: 'Account',
      timeIn: '07:12 AM | 2025-10-28',
    },
    {
      position: 'ST-1477',
      name: 'David Obi',
      department: 'Sales',
      timeIn: '06:58 AM | 2025-10-28',
    },
    {
      position: 'ST-2035',
      name: 'Kemi Ayo',
      department: 'Technology',
      timeIn: '07:30 AM | 2025-10-28',
    },
    {
      position: 'ST-1189',
      name: 'Michael Ajayi',
      department: 'HR',
      timeIn: '06:45 AM | 2025-10-28',
    },
    { position: 'ST-1024', name: 'John Doe', department: 'Media', timeIn: '07:50 AM | 2025-10-28' },
  ];

  private signIns$ = new BehaviorSubject<any[]>(this.loadSignIns());

  constructor(private httpClient: HttpClient) {
  
    this.signIns$.subscribe((list) => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(list || []));
      } catch (e) {
        
      }
    });
  }

  getStaff(): Observable<IStaff[]> {
    return this.httpClient.get<IStaff[]>(`${this.apiUrl}/users`);
  }

  createManualSignIn(signInData: {
    staffId: string;
    reason: string;
    notes?: string;
  }): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}/sign-ins`, {
      ...signInData,
      timestamp: new Date().toISOString(),
      type: 'manual',
      createdBy: 'security_personnel',
    });
  }
  createStaff(staffData: IStaff): Observable<IStaff> {
    return this.httpClient.post<IStaff>('https://jsonplaceholder.typicode.com/users', staffData);
  }
  deleteStaff(id: number): Observable<IStaff> {
    return this.httpClient.delete<IStaff>(`https://jsonplaceholder.typicode.com/users/${id}`);
  }
  editStaff(id: number, staffData: Partial<IStaff>): Observable<IStaff> {
    return this.httpClient.patch<IStaff>(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      staffData
    );
  }

  private loadSignIns(): any[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
    
    }
    return this.initialSignIns;
  }

  
  getSignIns(): Observable<any[]> {
    return this.signIns$.asObservable();
  }

  addSignIn(entry: { position: string; name: string; department: string; timeIn: string }) {
    const current = this.signIns$.getValue() || [];
    this.signIns$.next([...current, entry]);
  }

  deleteSignIn(entry: {
    position: string;
    name: string;
    department: string;
    timeIn: string;
  }): void {
    const current = this.signIns$.getValue() || [];
    const updated = current.filter(
      (item) => !(item.position === entry.position && item.timeIn === entry.timeIn)
    );
    this.signIns$.next(updated);
  }
}
