# Beastbond

Juego propio de estilo Pokémon, para móvil en vertical, con criaturas, ataques y reglas originales. Empiezas en Valdesol, eliges a tu compañero y sales a la Ruta 1 a combatir. El botón ☰ abre Equipo, Bolsa, Bestiario, Guardar y Nueva partida.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | El juego. Funciona sin conexión; necesita los dos `.js` al lado. |
| `criaturas.js` | Dibujo de las criaturas. |
| `valdesol.js` | Dibujo del pueblo, la ruta, los interiores y los personajes. |
| `docs/fichas.html` | Solo consulta: fichas de las criaturas. |
| `archivo/` | Pruebas y arte antiguos que el juego ya no usa. |
| `docs/movimientos.html` | Solo consulta: tabla de diseño de los ataques. Si algo no coincide, manda el juego. |

En iPhone, ábrelo con la app HTML Editor. Si no suena, quita el modo silencio y sube el volumen.

## Criaturas

| Nivel | Tipo Planta | Tipo Fuego | Tipo Agua |
|---|---|---|---|
| 1 a 15 | Cervil | Brasín | Ajolín |
| 16 a 35 | Cervoral | Brasgar | Ajolante |
| 36 a 100 | Cervosque (Planta/Hada) | Brasfiero (Fuego/Lucha) | Ajoldrago (Agua/Dragón) |

Los nombres de las evoluciones son provisionales.

## Atributos base

PS, Ataque, Defensa, Ataque especial, Defensa especial y Velocidad.

| Criatura | PS | Atq | Def | AtE | DfE | Vel | Total |
|---|---|---|---|---|---|---|---|
| Cervil | 50 | 49 | 55 | 55 | 65 | 41 | 315 |
| Cervoral | 65 | 68 | 70 | 70 | 85 | 52 | 410 |
| Cervosque | 85 | 80 | 90 | 100 | 115 | 60 | 530 |
| Brasín | 40 | 55 | 40 | 55 | 45 | 75 | 310 |
| Brasgar | 60 | 80 | 55 | 65 | 55 | 90 | 405 |
| Brasfiero | 75 | 115 | 70 | 90 | 70 | 110 | 530 |
| Ajolín | 60 | 48 | 65 | 50 | 52 | 40 | 315 |
| Ajolante | 80 | 65 | 80 | 65 | 67 | 48 | 405 |
| Ajoldrago | 100 | 90 | 105 | 100 | 85 | 50 | 530 |

Valor real a un nivel N (redondeando hacia abajo):

- PS = 2 × base × N / 100 + N + 10
- Resto = 2 × base × N / 100 + 5

## Tipos

- **Triángulo principal:** Fuego gana a Planta, Planta gana a Agua, Agua gana a Fuego.
- **Triángulo secundario:** Hada gana a Dragón, Dragón gana a Lucha, Lucha gana a Hada.
- **Muy eficaz:** x2. **Poco eficaz:** x1/2 (incluido atacar al mismo tipo).
- **Sin efecto:** Dragón contra Hada.
- Con dos tipos, los multiplicadores se multiplican entre sí.
- No hay bonus por usar un ataque de tu propio tipo.
- Los ataques sin tipo (golpes normales) hacen daño x1.

## Combate

- Cada criatura lleva hasta **4 ataques**, que se eligen en el botón Ataques.
- Los ataques **físicos** usan Ataque y Defensa; los **especiales**, los atributos especiales.
- Cada ataque tiene poder, precisión, usos (PP) y a veces probabilidad de estado.
- Ataca primero quien tenga más velocidad. Carga veloz siempre va antes.

| Estado | Efecto |
|---|---|
| Quemado | Pierde 1/16 de los PS por turno. Los de Fuego no se queman. |
| Dormido | No actúa durante 1 o 2 turnos. |
| Paralizado | Mitad de velocidad y 25% de no moverse. |
| Frenado | Mitad de velocidad y 20% de fallar. |
| Aturdido | Pierde ese turno si aún no había atacado. |
| Atrapado | Pierde 1/8 de los PS durante 3 turnos. |

## Ataques por nivel

Entre paréntesis, poder y precisión. Un guion indica que no hace daño.

### Línea de Cervil

| Nv. | Ataque (poder/precisión) | Efecto extra |
|---|---|---|
| 1 | Topetazo (40/100) | |
| 1 | Calma (-/100) | Recupera 35% de PS |
| 5 | Hojarasca (45/100) | |
| 10 | Látigo verde (50/100) | |
| 13 | Polen (-/60) | Duerme |
| 17 | Cornada (70/95) | |
| 22 | Coz doble (35/90) | Golpea dos veces |
| 27 | Vendaval de pétalos (85/90) | Dormir 20% |
| 32 | Raíces (35/85) | Atrapa |
| 36 | Luz del bosque (90/90) | Hada. Recupera parte del daño |
| 43 | Florecer (-/100) | Recupera 60% y quita estados |
| 50 | Brisa encantada (75/100) | Hada. Baja el ataque rival |
| 63 | Bosque ancestral (100/80) | |
| 72 | Primavera eterna (-/100) | Cura 10% durante 4 turnos |

### Línea de Brasín

| Nv. | Ataque (poder/precisión) | Efecto extra |
|---|---|---|
| 1 | Zarpazo (40/100) | |
| 1 | Provocar (-/95) | Baja la defensa rival |
| 5 | Brasazo (40/95) | Quemar 25% |
| 8 | Ascuas (45/100) | Quemar 10% |
| 11 | Gruñido (-/100) | Baja el ataque rival |
| 15 | Mordisco (65/100) | |
| 19 | Carga veloz (40/100) | Ataca primero |
| 25 | Rueda de fuego (80/90) | Daña también al usuario |
| 31 | Llamarada (90/85) | Quemar 30% |
| 36 | Furia de garras (105/85) | Lucha. Baja la propia defensa |
| 42 | Rugido feroz (-/85) | Baja mucho la defensa rival |
| 48 | Patada giratoria (85/80) | Lucha. Aturdir 30% |
| 58 | Infierno gemelo (100/75) | Quemar 50% |
| 70 | Corazón ardiente (-/100) | Sube ataque y velocidad |

### Línea de Ajolín

| Nv. | Ataque (poder/precisión) | Efecto extra |
|---|---|---|
| 1 | Coletazo (40/100) | |
| 1 | Baba (-/90) | Frena |
| 5 | Salpicón (45/100) | |
| 9 | Burbujas (45/100) | Frenar 20% |
| 14 | Escondite (-/100) | Sube la defensa |
| 18 | Dentellada (70/95) | |
| 23 | Cabezazo (65/90) | Aturdir 20% |
| 26 | Remolino (35/85) | Atrapa |
| 33 | Oleada (90/90) | |
| 38 | Aliento de dragón (90/90) | Dragón. Paralizar 30% |
| 46 | Niebla viscosa (-/80) | Baja la precisión rival |
| 54 | Cola de dragón (95/80) | Dragón |
| 66 | Gran marea (100/80) | |
| 77 | Lluvia (-/100) | Agua x1,5 durante 5 turnos |

## Arte, animación y sonido

- Criaturas generadas con Gemini (vista de frente y de espaldas) sobre fondo de un color liso, que luego se recorta.
- Cada línea tiene su propia forma de moverse en reposo, y cada ataque su gesto y efecto.
- Sonido generado por código: gritos retro y ataques más naturales. Hay botón de silencio y una pantalla para escuchar cada sonido.

## Decisiones de diseño

- Sin emojis: se usan iconos.
- Las listas no vuelven arriba al tocarlas.
- Las criaturas están en tierra, no bajo el agua.

## Pendiente

- **Desventaja de tipo:** a igual nivel, casi siempre pierde. Propuesta sin aprobar: un ataque contra su debilidad para cada línea.
- **Experiencia:** subir de nivel, aprender ataques y evolucionar.
- **Captura** de criaturas salvajes.
- **Mapa** e historia.

## Criaturas de la Ruta 1

| Criatura | Tipo | PS/Atq/Def/AtE/DefE/Vel | Ataques por nivel |
|---|---|---|---|
| Pelusín | Planta | 55/45/50/55/60/55 | los mismos que la familia de Cervil |
| Rocaspo | Roca | 65/58/85/35/55/25 | 1 Pedrada, Coletazo, Baba · 6 Cabezazo · 10 Calma · 13 Derrumbe · 18 Dentellada · 28 Peñasco |
| Zumbiz | Aire | 45/55/38/55/45/85 | 1 Ráfaga, Zarpazo, Provocar · 6 Veloz · 11 Gruñido · 13 Corte de aire · 28 Vendaval |

Roca gana a Fuego; Aire gana a Planta.

Evoluciones: Pelusín → Pelusón (14) · Rocaspo → Rocamuro (22) → Rocatitán (40) · Zumbiz → Zumbarón (25).

Ataques propios: Pelusón: Abrazo de musgo (14), Nube de esporas (24) · Rocamuro: Muralla (22), Avalancha (34) · Rocatitán: además, Terremoto (40), Furia de la montaña (55) · Zumbarón: Aguijón veloz (25), Huracán (40).

## Objetos

Se usan en combate. Se encuentran en la Ruta 1 y a veces al vencer (30 %).

| Objeto | Efecto |
|---|---|
| Vínculo | Captura criaturas salvajes. Se gasta: empiezas con 5, se encuentran más y la Profesora da 5 si no te quedan |
| Baya Dulce | Recupera la mitad de la vida |
| Néctar | Recupera toda la vida |
| Menta Viva | Recupera los PP |
| Hoja Clara | Quita estados |
| Guindilla | Sube el ataque |
| Corteza | Sube la defensa |
| Silbato | Huida segura |
