import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MasterService } from '../../service/master.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent implements AfterViewInit, OnDestroy {
  @ViewChild('searchText') searchText: ElementRef<HTMLInputElement> | any;
  private masterService = inject(MasterService);
  private subscription!: Subscription;

  ngAfterViewInit(): void {
    this.subscription = this.masterService.searchText$.subscribe((res: string) => {
      //if res is empty (via OnDestroy), clear the search input
      if (res == '') {
        this.searchText.nativeElement.value = '';
      }
    })
  }

  onChange(event: any) {
    debugger;
    //this.masterService.searchText$.next(this.searchText.nativeElement.value);
    this.masterService.searchText$.next(event.target.value);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
