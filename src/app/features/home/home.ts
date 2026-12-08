import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Welcome to FlyBook</mat-card-title>
        <mat-card-subtitle>Flight booking made simple</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>
          FlyBook is a small application that takes care of booking your flights.
          Choose your class, baggage and lounge access, and get a price.
        </p>
      </mat-card-content>
      <mat-card-actions>
        <a mat-flat-button routerLink="/booking"><mat-icon>flight_takeoff</mat-icon> Book a flight</a>
      </mat-card-actions>
    </mat-card>
  `,
})
export class Home {}
