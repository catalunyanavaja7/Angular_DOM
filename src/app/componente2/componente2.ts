import {Component, OnInit} from '@angular/core';
import {ServicioService} from '../servicio-service';

@Component({
  imports: [],
  selector: 'app-componente2',
  styleUrl: './componente2.css',
  templateUrl: './componente2.html',
  standalone: true
})
export class Componente2 implements OnInit{
  constructor(private s: ServicioService) {
  }


  ngOnInit() {
    let origen = document.getElementById('origen')!
    this.s.setTexto(origen.innerHTML)
    origen.style.display = 'none'

  }




}
