import {Component, OnInit} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dom',
  styleUrl: './dom.css',
  templateUrl: './dom.html',
  standalone: true
})
export class DOM implements OnInit{
  constructor() {}

  ngOnInit() {
    // Ejercicio 1
    let mayusculas = document.getElementById('mayus')!;
    mayusculas.innerText = mayusculas.innerText.toUpperCase()

    // Ejercicio 2
    let url = document.getElementById('url')!;
    url.innerText = document.URL


  }


}
