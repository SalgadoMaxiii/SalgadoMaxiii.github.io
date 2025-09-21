// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "como no sentirse bien, con todo lo que me da la vida ", time: 0 },
  { text: "hace tiempo que deje que lo que siento sea mi guia", time: 2.5},
  { text: "Ameri es el lugar al cual sueño llevarte un dia", time: 11 },
  { text: "una rosa en tu lunar une tu alma con la mia", time: 17 },
  { text: "como no sentirse bien, con todo lo que me da la vida", time: 23 },
  { text: "hace tiempo que deje que lo que siento sea mi guia", time: 26.5 },
  { text: "Ameri es el lugar al cual sueño llevarte un dia", time: 35 },
  { text: "una rosa en tu lunar une tu alma con la mia", time: 43 },
  { text: "me la paso dando clases, el trap es mi universidad", time: 46 },
  { text: "Me la paso dando palos como árbol de Navidad", time: 49 },
  { text: "Asan, Yesan con el Zecca es la santa trinidad", time: 52 },
  { text: "Cada 24 de junio es feriado nacional", time: 55 },
  { text: "Era hater y ahora es fan, trastorno de personalidad", time: 58 },
  { text: "Mejor no me den el arma que tengo la habilidad", time: 62 },
  { text: "Nunca cambié, no hubo plan B, tuve una oportunidad", time: 64 },
  { text: "A la misión imposible le di posibilidad", time: 68 },
  { text: "Un guerrero no se dobla cuando siente dolor", time:71},
  { text: "Aunque esté por perder todo, nunca pierde el honor", time: 73 },
  { text: "Si me caigo, me levanto, esa es la mentalidad", time: 76 },
  { text: "Si los míos están bien, no tengo una debilidad", time: 79 },
  { text: "¿Cómo no sentirse bien con todo lo que me da la vida?", time: 87 },
  { text: "Hace tiempo que dejé que lo que siento sea mi guía", time: 92 },
  { text: "Ameri es el lugar al cual sueño llevarte un día", time: 99 },
  { text: "Una rosa en tu lunar une tu alma con la mía", time: 105 },
  { text: "Diafrute la cancion, te amo Monserrat", time: 112 },
 

  
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 7.1
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);