import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripDataService } from '../../services/trip-data';
import { Trip } from '../../models/trip';
import { TripCardComponent } from '../trip-card/trip-card';
import { TripFormComponent } from '../trip-form/trip-form';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, TripCardComponent, TripFormComponent],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];
  selectedTrip: Trip = this.emptyTrip();

  constructor(
    private tripService: TripDataService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadTrips();
  }

  emptyTrip(): Trip {
    return {
      name: '',
      length: '',
      start: '',
      resort: '',
      perPerson: 0,
      image: '',
      description: ''
    };
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ERROR:', err);
      }
    });
  }

  editTrip(trip: Trip): void {
    this.selectedTrip = { ...trip };
  }

  saveTrip(): void {
    this.loadTrips();
    this.selectedTrip = this.emptyTrip();
  }

  deleteTrip(id: string): void {
    this.tripService.deleteTrip(id).subscribe({
      next: () => {
        this.loadTrips();
      },
      error: (err) => {
        console.error('DELETE ERROR:', err);
      }
    });
  }
}