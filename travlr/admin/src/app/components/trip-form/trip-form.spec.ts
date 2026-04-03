import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripDataService } from '../../services/trip-data';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-form.html',
  styleUrl: './trip-form.css'
})
export class TripFormComponent {
  @Output() tripAdded = new EventEmitter<void>();

  trip: Trip = {
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: 0,
    image: '',
    description: ''
  };

  constructor(private tripService: TripDataService) {}

  onSubmit(): void {
    this.tripService.addTrip(this.trip).subscribe({
      next: () => {
        this.tripAdded.emit();
        this.trip = {
          name: '',
          length: '',
          start: '',
          resort: '',
          perPerson: 0,
          image: '',
          description: ''
        };
      },
      error: (err) => {
        console.error('ERROR:', err);
      }
    });
  }
}