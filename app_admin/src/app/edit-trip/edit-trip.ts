
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip {
  private tripData = inject(TripData);

  tripCode = '';
  trip: Trip | null = null;
  message = '';

  loadTrip(): void {
    this.message = '';

    this.tripData.getTrip(this.tripCode).subscribe({
      
    next: (data) => {
      this.trip = {
        ...data,
        start: data.start ? data.start.substring(0, 10) : ''
    };
},

      error: () => {
        this.trip = null;
        this.message = 'Trip not found.';
      }
    });
  }

  saveTrip(): void {
    if (!this.trip) return;

    this.tripData.updateTrip(this.trip).subscribe({
      next: () => {
        this.message = 'Trip updated successfully!';
      },
      error: () => {
        this.message = 'Unable to update trip.';
      }
    });
  }
}
