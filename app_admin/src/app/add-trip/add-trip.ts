
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  imports: [FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {
  private tripData = inject(TripData);

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  saveTrip(): void {
    this.tripData.addTrip(this.trip).subscribe({
      next: () => {
        alert('Trip added successfully!');
        window.location.reload();
      },
      error: (err) => {
        console.error('Error adding trip:', err);
        alert('Unable to add trip.');
      }
    });
  }
}
