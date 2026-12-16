import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DOM} from './dom/dom';
import {Componente2} from './componente2/componente2';

@Component({
  imports: [RouterOutlet, DOM, Componente2],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true
})
export class App {
  protected readonly title = signal('AngularDom');
}
