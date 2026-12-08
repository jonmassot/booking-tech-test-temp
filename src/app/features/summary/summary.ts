import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-summary',
  imports: [MatButtonModule, MatCardModule, MatDividerModule, MatListModule],
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
})
export class Summary {
  // Intentionally empty: the candidate implements the logic.
}
