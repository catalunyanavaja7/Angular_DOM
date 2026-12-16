

export function yellowSubmarine(nEtiqueta) {
  document.getElementById(nEtiqueta).style.color = 'yellow';
}

export function changeSize(nEtiqueta) {
  document.getElementById(nEtiqueta).style.height = '120px'
}

export function countWords(nEtiqueta) {
  let contador = document.getElementById(nEtiqueta).innerHTML

  return contador.length
}
