import { Component } from '@angular/core';
import { EmployeeDashboardComponent } from './employee-dashboard/employee-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeDashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}