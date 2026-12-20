const WIKI_ARTICLES = {
  "ebony-wood": {
    title: "Madera y Árbol de Ébano",
    category: "Bloques",
    badge: "Bioma Ebony Forest",
    image: "assets/ebony-forest.jpg",
    stats: {
      "Tipo": "Bloque sólido / Construcción",
      "Resistencia": "Alta resistencia a explosiones",
      "Generación": "Sabana, Jungla Dispersa, Badlands",
      "Variantes": "21 estructuras naturales"
    },
    summary: "El Árbol de Ébano es un árbol de altura media con tronco negro de vetas oscuras e interior morado inspirado en la obsidiana. Su madera posee alta resistencia a explosiones.",
    details: [
      "El conjunto incluye troncos, madera descortezada (con partículas al usar hacha), tablones negros, vallas, puertas dobles coordinadas y texturas PBR.",
      "También incorpora bloques avanzados de construcción: Pletinas (losas verticales) y Esquinas (escaleras verticales).",
      "Aparece en unidades individuales poco frecuentes en Sabana, Junglas Dispersas y Tierras Baldías Boscosas."
    ]
  },
  "hydration-lemon": {
    title: "Sistema de Hidratación y Limonero",
    category: "Mecánicas e Ítems",
    badge: "Supervivencia",
    image: "assets/lore-spawn.jpg",
    stats: {
      "Niveles": "Agua > Limonada > Frutos (0.5)",
      "Fases cultivo": "4 etapas (Brote a Maduro)",
      "Cosecha": "1 a 4 limones",
      "Penalización (0)": "Efecto de Lentitud"
    },
    summary: "Sistema de sed integrado en el HUD inspirado en la barra de hambre de Minecraft. Obliga al jugador a mantenerse hidratado durante la exploración.",
    details: [
      "Agua (botella potion=0): mayor recuperación de hidratación.",
      "Limonada: bebida artesanal que recupera hidratación media.",
      "Frutos (Limones y Manzanas): restauran 0,5 unidades de agua.",
      "El Limonero crece en 4 fases (Brote, Arbolito, Árbol mediano de 1.5 bloques y Árbol maduro) y regresa a la fase 3 tras cosecharse."
    ]
  },
  "soldier-armor": {
    title: "Armadura Táctica de Soldado",
    category: "Equipo",
    badge: "Protección Militar",
    image: "assets/prof-soldier.png",
    stats: {
      "Piezas": "Casco, Chaleco, Pantalones, Botas",
      "Bonificación": "Alta protección + Resistencia a Knockback",
      "Obtención": "Simpatía, Cofres, Tradeos, Drops"
    },
    summary: "Armadura inspirada en el uniforme militar de ACSMP con chaleco antibalas reforzado que reduce el retroceso recibido.",
    details: [
      "Puede obtenerse derrotando Soldados Infectados.",
      "Los Soldados supervivientes pueden entregarte piezas si ganas su simpatía como señal de confianza.",
      "También aparece como botín en cofres e intercambios."
    ]
  },
  "bat-weapon": {
    title: "Bate",
    category: "Armas",
    badge: "Cuerpo a Cuerpo",
    image: "assets/item-bat.png",
    stats: {
      "Tipo": "Arma cuerpo a cuerpo (3D Attachable)",
      "Identificador": "acsmp:bat"
    },
    summary: "Arma contundente cuerpo a cuerpo con modelo 3D personalizado en mano para defenderse de las hordas infectadas.",
    details: [
      "Cuenta con modelo attachable dedicado en tercera y primera persona.",
      "Incluye un guiño secreto del creador del Add-on."
    ]
  },
  "professions": {
    title: "Las 8 Profesiones de Supervivientes",
    category: "Entidades",
    badge: "IA Cooperativa",
    image: "assets/prof-soldier.png",
    stats: {
      "Cantidad": "8 Profesiones",
      "Especies": "Cerdo, Vaca y Oveja",
      "Uniforme": "Fijo por profesión",
      "Optimización": "Sistema multicapa (27 texturas)"
    },
    summary: "La civilización de ACSMP se organiza en 8 profesiones con uniforme fijo que conservan incluso al viajar a otros climas.",
    details: [
      "Militares: Soldado, Soldado Invernal, Soldado Veraniego y Marine.",
      "Civiles y Soporte: Bombero, Científico (quienes también ejercen la medicina), Granjero y Ciudadano.",
      "Cuentan con IA social avanzada: simpatía, patrullas, defensa grupal, llamados de ayuda, entrega de objetos y compartir comida."
    ]
  },
  "infected-variants": {
    title: "Variantes Infectadas y Barnacles",
    category: "Entidades Hostiles",
    badge: "Sin Cura",
    image: "assets/mob-infected.png",
    stats: {
      "Origen": "Eye Blossom (Accidente de S.P.A.W.N.)",
      "Cura": "Ninguna (Irreversible)",
      "Potenciación": "Nocturna y Llamado de ayuda"
    },
    summary: "Criaturas corrompidas por la Eye Blossom. Cuentan con seguimiento memorial, llamados de ayuda con power-up y habilidades únicas según su profesión.",
    details: [
      "Soldado Infectado: aturde aplicando lentitud extrema.",
      "Soldado Invernal Infectado: lanza bolas de nieve teledirigidas que aturden.",
      "Científico Infectado: alta probabilidad de aplicar lentitud, veneno y debilidad.",
      "Bombero Infectado (Propuesta): el más fuerte y pesado; usa un extintor para golpes críticos o cegar a distancia.",
      "Marine Infectado (Propuesta): rápido en agua, usa ancla giratoria (Spin) e invoca Barnacles."
    ]
  },
  "bosses": {
    title: "Jefes y Entidades Mayores",
    category: "Jefes",
    badge: "Amenazas Extremas",
    image: "assets/boss-exegeta.png",
    stats: {
      "Entidad Suprema": "El Gran Exégeta",
      "Secreto S.P.A.W.N.": "El Gran Ignífugo",
      "Otros": "Zark Danniel (fase enemiga), Koran"
    },
    summary: "Las entidades más poderosas de AnimaliaCraft SMP, cada una ligada a los conflictos filosóficos y biológicos del mundo.",
    details: [
      "El Gran Exégeta: criatura colosal y dios-juez maligno amante de la divinidad cuyo veredicto es exterminar la vida mortal.",
      "El Gran Ignífugo: jefe secreto ligado a la gran chimenea del quinto nivel de S.P.A.W.N. (contemplado para futura actualización).",
      "Koran: experimento fallido con cicatrices en ojo y pecho que sirve como mercenario de Markus Robert hasta morir ante El Gran Exégeta."
    ]
  },
  "chronicle-l1": {
    title: "L.1 — El Origen de la Humanidad",
    category: "Lore y Crónicas",
    badge: "Archivo Histórico",
    image: "assets/lore-spawn.jpg",
    stats: {
      "Primera Humanidad": "Homo sapiens (Extinta)",
      "Causa": "Eye Blossom (Era Paleozoica)",
      "Segunda Humanidad": "Cerdos, Vacas y Ovejas",
      "Desarrollo": "7,000 años"
    },
    summary: "Crónica histórica que narra la extinción de Homo sapiens por influencia de la Eye Blossom y el surgimiento de la nueva humanidad.",
    details: [
      "La Eye Blossom existía desde el Paleozoico y desarrolló conciencia propia, incitando a Homo sapiens a guerras y caos hasta extinguirlos mientras los dioses observaban sin intervenir.",
      "Durante 7,000 años, cerdos, vacas y ovejas evolucionaron formando democracias, ciencia y fuerzas militares.",
      "Siglos después, el General Markus Robert forzó al científico Zark Danniel a alterar la Eye Blossom en S.P.A.W.N., desencadenando el accidente donde Henry Tusk obtuvo la simbiosis perfecta."
    ]
  }
};

// Buscador instantáneo y botón de página aleatoria
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("wiki-search");
  const resultsBox = document.getElementById("wiki-search-results");

  if (searchInput && resultsBox) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      resultsBox.innerHTML = "";
      if (!q) {
        resultsBox.style.display = "none";
        return;
      }

      const matches = Object.entries(WIKI_ARTICLES).filter(([id, art]) =>
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        resultsBox.innerHTML = `<div style="padding:8px 12px; color:#888;">Sin resultados</div>`;
      } else {
        matches.forEach(([id, art]) => {
          resultsBox.innerHTML += `<a href="article.html?id=${id}"><strong>${art.title}</strong> <span style="color:#aaa;">(${art.category})</span></a>`;
        });
      }
      resultsBox.style.display = "block";
    });
  }

  // Enlace de página aleatoria en la barra lateral
  const randomLink = document.getElementById("random-page-link");
  if (randomLink) {
    randomLink.addEventListener("click", (e) => {
      e.preventDefault();
      const keys = Object.keys(WIKI_ARTICLES);
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      window.location.href = `article.html?id=${randomKey}`;
    });
  }
});
