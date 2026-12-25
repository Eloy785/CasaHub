# CasaHub

A cultural smart home dashboard designed to give legacy iPads a second life.

Pantalla inteligente cultural, diseñada para el iPad 2 de 2011 (iOS 9). Español y hora local de Oaxaca de Juárez.

## Características

- Reloj y fecha de Oaxaca (UTC−06:00).
- Clima y pronóstico de Oaxaca mediante Open-Meteo.
- Calendario mensual, pendientes almacenados en el navegador.
- 10 fotografías de Oaxaca, Chihuahua y Boston, con fichas culturales y créditos.
- Rotación de imágenes, selección de colecciones y modo marco.
- Modo nocturno y calendario de los Boston Red Sox mediante el servicio de estadísticas de MLB.

## Publicar

1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama principal y `/(root)`. Guarda.
4. Abre el enlace que GitHub muestre en Safari del iPad.
5. Selecciona Compartir → Añadir a pantalla de inicio.

## Compatibilidad y privacidad

El código utiliza HTML, CSS básico, JavaScript ES5 y XMLHttpRequest; no necesita dependencias ni servidor. Se verificó la lógica en una simulación, pero Safari de iOS 9 y las solicitudes HTTPS deben probarse en el dispositivo real. Si una conexión a fotos, clima o MLB falla, la interfaz muestra el estado sin inventar datos.

Los pendientes y ajustes se almacenan localmente en el navegador. No se sincronizan ni se guardan en GitHub, y no generan notificaciones fuera de la página.

## Datos y fotografías

- Clima: [Open-Meteo](https://open-meteo.com/).
- Partidos: [MLB](https://www.mlb.com/redsox/schedule).
- Fotografías: Wikimedia Commons. Los créditos, las licencias y los enlaces a los originales están en las fichas culturales de cada fotografía. Las imágenes se incluyen localmente para evitar solicitudes a servidores de fotografía durante el uso, y se muestran adaptando el encuadre. Consulta [los créditos completos](PHOTOGRAPHY.md).
