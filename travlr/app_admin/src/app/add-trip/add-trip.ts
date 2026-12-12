import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: false,
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {

  trip: Trip = new Trip();
  message: string = '';

  constructor(
    private tripData: TripData,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  addTrip(): void {
    this.tripData.addTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.message = error.error?.message || 'Unable to add trip.';
        this.cdr.detectChanges();
      }
    });
  }
}
