import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './layout/menu/menu';

@Component({
  imports: [RouterOutlet, Menu],
  selector: 'app-root',
  styleUrl: './app.scss',
  template: `
    <app-menu />
    <main><router-outlet /></main>
  `,
})
export class App {}
