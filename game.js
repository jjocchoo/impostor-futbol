class JugadorHumano {
  constructor() {
    this.impostor = false;
  }
}

let jugadoresHumanos = [];
let turno = 0;
let jugadorFutbol = null;

const jugadoresFutbol = [
  { nombre: "Lionel Messi", imagen: "messi.jpg" },
  { nombre: "Cristiano Ronaldo", imagen: "cr7.jpg" },
  { nombre: "Kylian Mbappé", imagen: "mbappe.jpg" },
  { nombre: "Neymar Jr", imagen: "neymar.jpg" },
  { nombre: "Kevin De Bruyne", imagen: "kdb.jpg" },
  { nombre: "Erling Haaland", imagen: "haaland.jpg" },
  { nombre: "Robert Lewandowski", imagen: "lewandowski.jpg" },
  { nombre: "Luka Modrić", imagen: "modric.jpg" },
  { nombre: "Karim Benzema", imagen: "benzema.jpg" },
  { nombre: "Mohamed Salah", imagen: "salah.jpg" },

  { nombre: "Vinícius Jr", imagen: "vini.jpg" },
  { nombre: "Jude Bellingham", imagen: "bellingham.jpg" },
  { nombre: "Harry Kane", imagen: "kane.jpg" },
  { nombre: "Antoine Griezmann", imagen: "griezmann.jpg" },
  { nombre: "Sergio Ramos", imagen: "ramos.jpg" },
  { nombre: "Pedri", imagen: "pedri.jpg" },
  { nombre: "Gavi", imagen: "gavi.jpg" },
  { nombre: "Xavi Hernández", imagen: "xavi.jpg" },
  { nombre: "Andrés Iniesta", imagen: "iniesta.jpg" },
  { nombre: "Zinedine Zidane", imagen: "zidane.jpg" },

  { nombre: "Ronaldinho", imagen: "ronaldinho.jpg" },
  { nombre: "Ronaldo Nazário", imagen: "ronaldo.jpg" },
  { nombre: "Kaká", imagen: "kaka.jpg" },
  { nombre: "Pelé", imagen: "pele.jpg" },
  { nombre: "Diego Maradona", imagen: "maradona.jpg" },
  { nombre: "Carlos Tevez", imagen: "tevez.jpg" },
  { nombre: "Ángel Di María", imagen: "dimaria.jpg" },
  { nombre: "Paulo Dybala", imagen: "dybala.jpg" },
  { nombre: "Sergio Agüero", imagen: "aguero.jpg" },
  { nombre: "Lautaro Martínez", imagen: "lautaro.jpg" },

  { nombre: "Franz Beckenbauer", imagen: "beckenbauer.jpg" },
  { nombre: "Manuel Neuer", imagen: "neuer.jpg" },
  { nombre: "Thomas Müller", imagen: "muller.jpg" },
  { nombre: "Joshua Kimmich", imagen: "kimmich.jpg" },
  { nombre: "Toni Kroos", imagen: "kroos.jpg" },
  { nombre: "Marco Reus", imagen: "reus.jpg" },
  { nombre: "David Beckham", imagen: "beckham.jpg" },
  { nombre: "Wayne Rooney", imagen: "rooney.jpg" },
  { nombre: "Paul Scholes", imagen: "scholes.jpg" },
  { nombre: "Steven Gerrard", imagen: "gerrard.jpg" },

  { nombre: "Frank Lampard", imagen: "lampard.jpg" },
  { nombre: "Didier Drogba", imagen: "drogba.jpg" },
  { nombre: "Samuel Eto'o", imagen: "etoo.jpg" },
  { nombre: "Yaya Touré", imagen: "yaya.jpg" },
  { nombre: "Andrea Pirlo", imagen: "pirlo.jpg" },
  { nombre: "Gianluigi Buffon", imagen: "buffon.jpg" },
  { nombre: "Paolo Maldini", imagen: "maldini.jpg" },
  { nombre: "Alessandro Del Piero", imagen: "delpiero.jpg" },
  { nombre: "Francesco Totti", imagen: "totti.jpg" },
  { nombre: "Zlatan Ibrahimović", imagen: "zlatan.jpg" },

  { nombre: "Luis Suárez", imagen: "suarez.jpg" },
  { nombre: "Edinson Cavani", imagen: "cavani.jpg" },
  { nombre: "Diego Forlán", imagen: "forlan.jpg" },
  { nombre: "Arjen Robben", imagen: "robben.jpg" },
  { nombre: "Robin van Persie", imagen: "vanpersie.jpg" },
  { nombre: "Johan Cruyff", imagen: "cruyff.jpg" },
  { nombre: "Ruud Gullit", imagen: "gullit.jpg" },
  { nombre: "Thierry Henry", imagen: "henry.jpg" },
  { nombre: "Iker Casillas", imagen: "casillas.jpg" },
  { nombre: "Gerard Piqué", imagen: "pique.jpg" },
  { nombre: "Carles Puyol", imagen: "puyol.jpg" },
  { nombre: "David Villa", imagen: "villa.jpg" },
  { nombre: "Fernando Torres", imagen: "torres.jpg" },

  { nombre: "Julián Álvarez", imagen: "julian.jpg" },
  { nombre: "Enzo Fernández", imagen: "enzo.jpg" },
  { nombre: "Alexis Mac Allister", imagen: "macallister.jpg" },
  { nombre: "Cristian Romero", imagen: "romero.jpg" },
  { nombre: "Emiliano Martínez", imagen: "dibumartinez.jpg" },

  { nombre: "Ronald Araújo", imagen: "araujo.jpg" },
  { nombre: "Darwin Núñez", imagen: "darwin.jpg" },
  { nombre: "Dani Olmo", imagen: "olmo.jpg" },
  { nombre: "Mikel Oyarzabal", imagen: "oyarzabal.jpg" },
  { nombre: "Unai Simón", imagen: "unai.jpg" },

  { nombre: "Matthijs de Ligt", imagen: "deligt.jpg" },
  { nombre: "Cody Gakpo", imagen: "gakpo.jpg" },
  { nombre: "Denzel Dumfries", imagen: "dumfries.jpg" },

  { nombre: "Ousmane Dembélé", imagen: "dembele.jpg" },
  { nombre: "Randal Kolo Muani", imagen: "kolomuani.jpg" },
  { nombre: "William Saliba", imagen: "saliba.jpg" },

  { nombre: "Declan Rice", imagen: "rice2.jpg" },
  { nombre: "Jack Grealish", imagen: "grealish.jpg" },
  { nombre: "Trent Alexander-Arnold", imagen: "trent.jpg" },
  { nombre: "Reece James", imagen: "reece.jpg" },
  { nombre: "Jordan Pickford", imagen: "pickford.jpg" },

  { nombre: "Federico Chiesa", imagen: "chiesa.jpg" },
  { nombre: "Nicolo Barella", imagen: "barella.jpg" },
  { nombre: "Donnarumma", imagen: "donnarumma.jpg" },

  { nombre: "Bruno Guimarães", imagen: "guimaraes.jpg" },
  { nombre: "Casemiro", imagen: "casemiro.jpg" },
  { nombre: "Richarlison", imagen: "richarlison.jpg" },
  { nombre: "Gabriel Jesus", imagen: "jesus.jpg" },
  { nombre: "Marquinhos", imagen: "marquinhos.jpg" },

  { nombre: "Hirving Lozano", imagen: "lozano.jpg" },
  { nombre: "Edson Álvarez", imagen: "edson.jpg" },
  { nombre: "Raúl Jiménez", imagen: "raul.jpg" },

  { nombre: "Kim Min-jae", imagen: "kim.jpg" },
  { nombre: "Santiago Giménez", imagen: "santi.jpg" },
  { nombre: "Son Heung-Min", imagen: "son.jpg" },
  { nombre: "Ivan Rakitić", imagen: "rakitic.jpg" },
  { nombre: "Mohammed Kudus", imagen: "kudus.jpg" },

  { nombre: "Josko Gvardiol", imagen: "gvardiol.jpg" },
  { nombre: "Giovani dos Santos", imagen: "gio.jpg" },
{ nombre: "Héctor Herrera", imagen: "hh.jpg" },
  { nombre: "Marcelo Brozovic", imagen: "brozovic.jpg" },
  {nombre: "Alexis Vega" , imagen: "vega.jpg"},
  {nombre: "Carlos Vela", imagen: "vela.jpg"}
];


// ================== INICIAR JUEGO ==================

document.getElementById("iniciarJuego").onclick = iniciarJuego;

function iniciarJuego() {
  jugadoresHumanos = [];
  turno = 0;

  const totalJugadores = parseInt(
    document.getElementById("numJugadores").value
  );
  const totalImpostores = parseInt(
    document.getElementById("numImpostores").value
  );

  if (totalJugadores < 3) {
    alert("Debe haber al menos 3 jugadores");
    return;
  }

  if (totalImpostores < 1 || totalImpostores >= totalJugadores) {
    alert("Número de impostores inválido");
    return;
  }

  for (let i = 0; i < totalJugadores; i++) {
    jugadoresHumanos.push(new JugadorHumano());
  }

  jugadorFutbol =
    jugadoresFutbol[Math.floor(Math.random() * jugadoresFutbol.length)];

  let usados = [];
  while (usados.length < totalImpostores) {
    let idx = Math.floor(Math.random() * jugadoresHumanos.length);
    if (!usados.includes(idx)) {
      usados.push(idx);
      jugadoresHumanos[idx].impostor = true;
    }
  }

  document.getElementById("configuracion").style.display = "none";
  mostrarPantallaPaso();
}

// ================== PANTALLAS ==================

function mostrarPantallaPaso() {
  document.getElementById("nombre").textContent =
    "Pásale el teléfono al jugador " + (turno + 1);

  document.getElementById("foto").style.display = "none";
  document.getElementById("rol").style.display = "none";

  document.getElementById("verRol").style.display = "inline";
  document.getElementById("ocultarRol").style.display = "none";
}

// ================== BOTONES ==================

document.getElementById("verRol").onclick = () => {
  if (turno >= jugadoresHumanos.length) return;

  const jugador = jugadoresHumanos[turno];
  const rolDiv = document.getElementById("rol");

  if (jugador.impostor) {
    document.getElementById("nombre").textContent = "IMPOSTOR 😈";
    document.getElementById("foto").style.display = "none";
    rolDiv.textContent = "Eres el impostor";
    rolDiv.className = "impostor";
  } else {
    document.getElementById("nombre").textContent =
      jugadorFutbol.nombre;

    document.getElementById("foto").src =
      "img/" + jugadorFutbol.imagen;

    document.getElementById("foto").style.display = "block";
    rolDiv.textContent = "Jugador normal";
    rolDiv.className = "normal";
  }

  rolDiv.style.display = "block";
  document.getElementById("verRol").style.display = "none";
  document.getElementById("ocultarRol").style.display = "inline";
};

document.getElementById("ocultarRol").onclick = () => {
  turno++;

  if (turno < jugadoresHumanos.length) {
    mostrarPantallaPaso();
  } else {
    document.getElementById("nombre").textContent =
      "Todos listos. ¡Empieza el juego!";

    document.getElementById("foto").style.display = "none";
    document.getElementById("rol").style.display = "none";
    document.getElementById("verRol").style.display = "none";
    document.getElementById("ocultarRol").style.display = "none";
  }
};
