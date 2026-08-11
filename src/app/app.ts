import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Assurance } from './assurance/assurance';
import { Type } from './type/type';
import { addAssurance } from './assurance/addAssurance';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Assurance, Type, addAssurance, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('gestion-front-iage');
}

