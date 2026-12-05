# Umbral Salvaje

Prototipo web original de exploración y combate por turnos. Elige a Nico o Vera, dos protagonistas adolescentes con ropa deportiva original, y escribe el nombre para recorrer Villa Farol en 2D. Viaja desde allí a Ciudad Prisma, un centro urbano moderno con estación de metro, torres y vecinos con quienes conversar o combatir. Desde cualquiera de las ciudades puedes explorar tres escenarios silvestres: Pradera de Bruma, Laguna Luciérnaga y Sendero del Viento. Al elegir una ruta, una cinemática breve con relato propio te lleva automáticamente al escenario; luego puedes recorrer sus caminos, césped alto, árboles pequeños, lagos y retar a dos entrenadores. Acércate y pulsa E (o usa el botón de interacción) para combatir.

La **Crónica** narra el origen de las bestias por Ardalia, Vulkán y Náyume, las Tres Primeras. Al caminar por la hierba alta pueden aparecer bestias salvajes al azar; también puedes pulsar **Buscar bestia** para iniciar un encuentro cuando quieras. Debilita a la criatura y usa la cápsula de vínculo para capturarla. Las capturas se añaden a tu colección; desde **Equipo** puedes rotar hasta tres bestias. Al vencer o capturar una bestia salvaje, todo el equipo recibe 10 EXP; vencer a un entrenador da 15 EXP. Al terminar el combate, vuelves automáticamente al mismo escenario y recibes el mensaje del resultado. Captura seis especies, gana tres desafíos de entrenadores y entrena a los tres integrantes hasta nivel 5 para revelar rastros legendarios en sus regiones.

El bestiario contiene 200 criaturas originales, veinte de cada elemento. Los duelos incluyen arremetida, defensa, cambio de integrante, captura, victoria/derrota y reinicio. Es una página local, sin cuentas, multijugador, dependencias externas de ejecución ni recursos de juego externos.

## Probar en línea

Prueba el prototipo en línea en [Umbral Salvaje](https://abaddonva.github.io/umbral-salvaje-prototype/). Comparte ese enlace para que otras personas lo jueguen desde su navegador.

## Ejecutar

Requiere Node.js 18 o posterior. En PowerShell, desde la carpeta del proyecto, ejecuta `npm.cmd start` y visita `http://localhost:8000` en un navegador moderno. En otros terminales, usa `npm start`. Selecciona tu personaje y nombre; desde Villa Farol usa el botón **Visitar Ciudad Prisma** para explorar la nueva ciudad. En ambas ciudades, abre **Rutas silvestres** para elegir un escenario y vuelve a la ciudad de origen con el botón de salida. Muévete con W, A, S, D o las flechas; busca bestias en la hierba alta y pulsa E cerca de un vecino o retador. Consulta **Crónica** para ver el progreso y las pistas primordiales. El servidor solo entrega los archivos locales del prototipo.

## Probar

En PowerShell, ejecuta las pruebas con:

```sh
npm.cmd test
```

En otros terminales, usa `npm test`. Las pruebas del navegador están en `http://localhost:8000/tests/battle-browser.html`. Todo el código, interfaz, personajes, criaturas e ilustraciones son originales.
