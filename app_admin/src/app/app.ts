import { Component, signal } from '@angular/core';
import { TripList } from './trip-list/trip-list';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';
import { Login } from './login/login';
@Component({
  selector: 'app-root',
  imports: [TripList, AddTrip, EditTrip, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isLoggedIn = signal(false);
}
