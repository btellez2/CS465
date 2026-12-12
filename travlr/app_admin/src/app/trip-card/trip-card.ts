import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  standalone: false,
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {

  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<void>();

  constructor(private tripData: TripData) {}

  deleteTrip(): void {
    if (confirm(`Are you sure you want to delete ${this.trip.name}?`)) {
      this.tripData.deleteTrip(this.trip.code).subscribe({
        next: () => {
          this.tripDeleted.emit();
        },
        error: (error) => {
          console.error(error);
          alert('Unable to delete trip.');
        }
      });
    }
  }
}
