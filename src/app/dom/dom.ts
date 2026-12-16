import {Component, Input, OnInit} from '@angular/core';
// @ts-ignore
import {yellowSubmarine} from '../funcions.js'
// @ts-ignore
import {changeSize} from '../funcions.js'
// @ts-ignore
import {countWords} from '../funcions.js';
import {ServicioService} from '../servicio-service';

@Component({
  imports: [],
  selector: 'app-dom',
  styleUrl: './dom.css',
  templateUrl: './dom.html',
  standalone: true
})
export class DOM implements OnInit{

  @Input() inputMensaje: string;

  constructor(private s:ServicioService) {
    this.inputMensaje = ''

  }

  ngOnInit() {
    // Ejercicio 1
    let mayusculas = document.getElementById('mayus')!;
    mayusculas.innerText = mayusculas.innerText.toUpperCase()

    // Ejercicio 2
    let url = document.getElementById('url')!;
    url.innerText = document.URL

    // Ejercicio 3
    yellowSubmarine('amarillo')

    // Ejercicio 4
    changeSize('tabla')

    // Ejercicio 6
    let recuento = countWords('frase')
    document.getElementById('recuento')!.innerHTML = 'Letras: ' + recuento;

    // Ejercicio 7
    document.getElementById('imagen')!.innerHTML = '<img src="foto.jpg" width="200">'

    // Ejercicio 10
    let destino = document.getElementById('destino')!
    destino.innerHTML = this.s.getTexto()
    destino.style.color = 'red'

    // Ejercicio 11
    document.getElementById('mensajePadre')!.innerHTML = this.inputMensaje




  }


}
