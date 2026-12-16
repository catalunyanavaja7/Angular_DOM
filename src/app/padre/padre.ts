import {Component, Input} from '@angular/core';
import {ServicioService} from '../servicio-service';
import {DOM} from '../dom/dom';

@Component({
  imports: [
    DOM
  ],
  selector: 'app-padre',
  styleUrl: './padre.css',
  templateUrl: './padre.html',
  standalone: true
})
export class Padre {
  mensaje: string;

  constructor(public s: ServicioService) {
    this.mensaje = "Mensaje del padre!"
  }


}
