import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DOM} from './dom/dom';

@Component({
  imports: [RouterOutlet, DOM],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true
})
export class App {
  protected readonly title = signal('AngularDom');
}
