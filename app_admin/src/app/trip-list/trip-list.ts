
import { Component, inject, OnInit, signal } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-list',
  imports: [TripCard],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripList implements OnInit {
  private tripData = inject(TripData);

  trips = signal<Trip[]>([]);

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (data) => {
        this.trips.set(data);
        console.log('Trips received:', data);
      },
      error: (err) => {
        console.error('Error loading trips:', err);
      }
    });
  }
}
