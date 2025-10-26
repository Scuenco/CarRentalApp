import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  dashboardList: any[] = [];
  http = inject(HttpClient);

ngOnInit(): void {
  this.getDashboardData();
}

getDashboardData() {
  this.http.get('/api/CarRentalApp/geAllBookings').subscribe((result: any) => {
    this.dashboardList = result.data;
    console.log("Dashboard List:", this.dashboardList);
  })
}
}
