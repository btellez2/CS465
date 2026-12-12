import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-list',
  standalone: false,
  styleUrl: './trip-list.css',
  templateUrl: './trip-list.html',
})
export class TripList implements OnInit {

  trips: Trip[] = [];
  message: string = '';

  constructor(
    private tripData: TripData,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  getTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (trips) => {
        this.trips = trips;
        this.message = '';
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
        this.message = 'Unable to retrieve trips.';
        this.cdr.detectChanges();
      }
    });
  }
}
