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
    let mayusculas = document.getElementById('mayus')!;
    mayusculas.innerText = mayusculas.innerText.toUpperCase()

  }


}
