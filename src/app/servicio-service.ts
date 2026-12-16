import { Service } from '@angular/core';

@Service()
export class ServicioService {
  public texto: string;

  constructor() {
    this.texto = ''
  }

  setTexto(texto: string) {
    this.texto = texto;
  }

  getTexto() {
    return this.texto
  }



}
