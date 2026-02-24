function toggleMode() {
  const html = document.documentElement

  // Isso substitui todo aquele 'if/else' de cima
  html.classList.toggle("light")

  const img = document.querySelector("#profile img")

  if (html.classList.contains("light")) {
    img.setAttribute("src", "./assets/avatar-light.png")
  } else {
    img.setAttribute("src", "./assets/avatar.png")
  }
}
//também pode ser usado simplificado, usando html.classlist.toggle('light), é a mesma coisa. //
//sobre a troca de imagem: if- se tiver o light mode, adicionar a imagem light. Else- se tiver sem light mode, manter a imagem normal.//
//queryselector: busca a imagem no documento//
//sobre o toggle de novo: Só para você entender por que o código ficou menor: O seu if/else original dizia: "Se tiver a classe light, remova. Se não tiver, adicione." O html.classList.toggle("light") faz exatamente isso em uma única linha. Ele funciona como um interruptor de luz: se está aceso, apaga; se está apagado, acende.//
