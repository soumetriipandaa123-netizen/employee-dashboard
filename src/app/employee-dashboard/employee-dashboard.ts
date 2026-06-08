import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboardComponent {

  searchText = '';

  employees = [
    {
      name: 'Soumetri Panda',
      department: 'Frontend Developer',
      salary: 55000,
      active: true
    },
    {
      name: 'Rahul Kumar',
      department: 'Backend Developer',
      salary: 65000,
      active: true
    },
    {
      name: 'Ananya Das',
      department: 'UI/UX Designer',
      salary: 45000,
      active: false
    },
    {
      name: 'Rakesh Mishra',
      department: 'Tester',
      salary: 40000,
      active: true
    }
  ];

  get filteredEmployees() {
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  get totalEmployees() {
    return this.employees.length;
  }

  get activeEmployees() {
    return this.employees.filter(emp => emp.active).length;
  }

  get departments() {
    return new Set(
      this.employees.map(emp => emp.department)
    ).size;
  }
}