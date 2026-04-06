import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { TripListComponent } from './components/trip-list/trip-list';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: TripListComponent }
];