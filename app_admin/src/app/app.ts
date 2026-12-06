import { Component } from '@angular/core';
import { TripList } from './trip-list/trip-list';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';

@Component({
  selector: 'app-root',
  imports: [TripList, AddTrip, EditTrip],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
