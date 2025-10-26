import { AsyncPipe, JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, signal, inject, OnDestroy, OnInit } from '@angular/core';
import { combineLatest, debounceTime, map, Observable, tap } from 'rxjs';
import { MasterService } from '../../service/master.service';

@Component({
  selector: 'app-vehicles',
  imports: [JsonPipe, AsyncPipe],
  templateUrl: './vehicles.component.html',
  styleUrl: './vehicles.component.css'
})
export class VehiclesComponent implements OnInit, OnDestroy {
  vehicleFormData = signal({
    carId: 0,
    brand: "",
    model: "",
    year: 0,
    color: "",
    dailyRate: 0,
    carImage: "",
    regNo: ""
  });

  isEditing = false;
  carList$: Observable<any[]> = new Observable<any[]>;
  http = inject(HttpClient);
  masterService = inject(MasterService);
  apiUrl: string = "/api/CarRentalApp/GetCars";
  filteredList$: Observable<any[]> = new Observable<any[]>;

  constructor() {}

  loadCars() {
    this.carList$ = this.http.get<any>(this.apiUrl).pipe(
      map((result: any) => {
        return result.data
      })
    );
    const search$ = this.masterService.searchText$.pipe(
      debounceTime(300),
    )

    this.filteredList$ = combineLatest([this.carList$, search$]).pipe(
      map(([cars, searchText]) =>
        !searchText.trim() ? cars
        : cars.filter((car: any) => car.brand.toLowerCase().includes(searchText.toLowerCase()))
        ))
  }

  ngOnInit(): void {
    this.loadCars();
  }

  updateForm(key: string, event: any) {
    this.vehicleFormData.update((data: any) => ({...data, [key]: event.target.value}) )
  }

  onSaveCar() {
    if (this.isEditing) {
      // Update existing car
      this.http.put('/api/CarRentalApp/UpdateCar', this.vehicleFormData()).subscribe((res: any) => {
        if (res.result) {
          alert("Vehicle updated successfully!");
          this.loadCars(); // refresh list
        } else {
          alert (res.message);
        }
      });
    } else {
      // Create new car
      this.http.post('/api/CarRentalApp/CreateNewCar', this.vehicleFormData()).subscribe((res: any) => {
        if (res.result) {
          alert("Vehicle created successfully!");
          this.loadCars();
        } else {
          alert(res.message);
        }
      });
    }
  }

  onEdit(data: any) {
    this.isEditing = true;
    this.vehicleFormData.set({
      carId: data.carId || 0,
      brand: data.brand || "",
      model: data.model || "",
      year: data.year || 0,
      color: data.color || "",
      dailyRate: data.dailyRate || 0,
      carImage: data.carImage || "",
      regNo: data.regNo || ""
    });
  }

  onAddNew() {
    this.isEditing = false;
    this.vehicleFormData.set({
      carId: 0,
      brand: '',
      model: '',
      year: 0,
      color: '',
      dailyRate: 0,
      carImage: '',
      regNo: ''
    });
  }

  onReset() {
    this.isEditing ? this.onEdit(this.vehicleFormData()) : this.onAddNew();
  }

  onDelete(id: number) {
    const isDelete = confirm("Confirm delete?");
    debugger;
    if (isDelete == true) {
      this.http.delete('/api/CarRentalApp/DeleteCarbyCarId?carid=' + id).subscribe((res : any) => {
      if (res.result) {
        alert("Vehicle deleted successfully.");
        this.loadCars();
      } else {
        alert (res.message);
      }
    });
    }
  }

  ngOnDestroy(): void {
    this.masterService.searchText$.next("");
  }
}
