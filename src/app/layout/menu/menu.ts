import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
  styleUrl: './menu.scss',
  template: `
    <mat-toolbar color="primary">
      <mat-icon aria-hidden="true">flight</mat-icon>
      <span class="brand">FlyBook</span>
      <nav aria-label="Main">
        <a mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a mat-button routerLink="/booking" routerLinkActive="active">Booking</a>
      </nav>
    </mat-toolbar>
  `,
})
export class Menu {}
