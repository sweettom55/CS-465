import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Input() trip: Trip = {
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: 0,
    image: '',
    description: ''
  };

  @Output() tripSaved = new EventEmitter<void>();

  constructor(private tripService: TripDataService) {}

  onSubmit(): void {
    if (this.trip._id) {
      this.tripService.updateTrip(this.trip._id, this.trip).subscribe({
        next: () => {
          this.tripSaved.emit();
          this.resetForm();
        },
        error: (err) => {
          console.error('UPDATE ERROR:', err);
        }
      });
    } else {
      this.tripService.addTrip(this.trip).subscribe({
        next: () => {
          this.tripSaved.emit();
          this.resetForm();
        },
        error: (err) => {
          console.error('POST ERROR:', err);
        }
      });
    }
  }

  resetForm(): void {
    this.trip = {
      name: '',
      length: '',
      start: '',
      resort: '',
      perPerson: 0,
      image: '',
      description: ''
    };
  }
}