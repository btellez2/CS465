import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: false,
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  trip: Trip = new Trip();
  code: string = '';
  message: string = '';
  loaded: boolean = false;

  constructor(
    private tripData: TripData,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code') || '';

    this.tripData.getTrip(this.code).subscribe({
      next: (trip) => {
        this.trip = trip;
        this.trip.start = trip.start.substring(0, 10);
        this.loaded = true;
        this.cdr.detectChanges();
      },
      error: () => {
        this.message = 'Unable to retrieve trip.';
        this.cdr.detectChanges();
      }
    });
  }

  updateTrip(): void {
    this.tripData.updateTrip(this.code, this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.message = error.error?.message || 'Unable to update trip.';
        this.cdr.detectChanges();
      }
    });
  }
}
