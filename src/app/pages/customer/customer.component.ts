import { NgIf } from '@angular/common';
import { Component, computed, inject, OnDestroy, OnInit, resource, Signal } from '@angular/core';
import { MasterService } from '../../service/master.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-customer',
  imports: [NgIf],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent implements OnInit, OnDestroy{
  // customerList1: any[]=[];
  http = inject(HttpClient);
  masterService = inject(MasterService);
  searchText = toSignal(this.masterService.searchText$, {initialValue: ''});

  constructor() {
    this.masterService.searchText$.subscribe((res: any) => {
      //debugger;
    } )
  }

  // getAllCustomers() {
  //   this.http.get("/api/CarRentalApp/GetCustomers").subscribe((result: any) => {
  //     this.customerList1 = result.data;
  //   })
  // }

  customerList = resource({ //*Angular 19
    loader: () => {
      return fetch("/api/CarRentalApp/GetCustomers") //or by http
      .then((result) => result.json() as Promise<any>)
    }
  })

  filteredCustomers = computed(() => {
      const custData = this.customerList.value()?.data || [];
      const search = this.searchText().toLowerCase();
      return custData.filter((customer: any) =>
        customer.customerName.toLowerCase().includes(search));
  })

  ngOnInit() {
  }

  onReload() {
    this.customerList.reload();//it will execute the loader() from resource
  }

  ngOnDestroy(): void {
    this.masterService.searchText$.next("");//to unsubscribe, set next to empty string
  }

}
