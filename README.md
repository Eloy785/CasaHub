# CasaHub

A cultural smart home dashboard designed to give legacy iPads a second life.

Pantalla inteligente cultural, diseñada para el iPad 2 de 2011 (iOS 9). Español y hora local de Oaxaca de Juárez.

## Características

- Reloj y fecha de Oaxaca (UTC−06:00).
- Clima y pronóstico de Oaxaca mediante Open-Meteo.
- Calendario mensual, pendientes almacenados en el navegador.
- 22 fotografías de Oaxaca, Chihuahua y Boston, con fichas culturales y créditos.
- Rotación de imágenes con mezcla aleatoria sin repeticiones dentro de cada ciclo, transiciones suaves, selección de colecciones y modo marco.
- Modo ambiental automático tras 30 segundos de inactividad (ajustable o desactivable): mantiene las fotos, el reloj y el clima visibles. Toca la pantalla para recuperar los controles; también puedes activarlo manualmente.
- Interfaz azul rey en paneles y controles, fotografías sin tinte de color, y tipografías locales Space Grotesk y Rajdhani.
- Colección privada de fotos familiares: importa, nombra y quita fotografías desde el dispositivo.
- Álbum privado de Supabase (opcional): sincroniza nuevas fotos cada 2 minutos mediante una cuenta de solo lectura. Consulta [la configuración del álbum](SUPABASE.md).
- Modo nocturno y calendario de los Boston Red Sox mediante el servicio de estadísticas de MLB.

## Publicar

1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama principal y `/(root)`. Guarda.
4. Abre el enlace que GitHub muestre en Safari del iPad.
5. Selecciona Compartir → Añadir a pantalla de inicio.

## Compatibilidad y privacidad

El código utiliza HTML, CSS básico, JavaScript ES5 y XMLHttpRequest; no necesita dependencias ni servidor. Se verificó la lógica en una simulación, pero Safari de iOS 9 y las solicitudes HTTPS deben probarse en el dispositivo real. Si una conexión a fotos, clima o MLB falla, la interfaz muestra el estado sin inventar datos.

Los pendientes, ajustes y fotos familiares importadas localmente se almacenan en el navegador. El álbum opcional de Supabase usa almacenamiento privado separado y nunca publica fotos o contraseñas en GitHub. Si eliges mantener sesión, el token de la cuenta de solo lectura se guarda en el navegador. Los pendientes no generan notificaciones fuera de la página.

## Añadir fotos familiares

En CasaHub abre **Fotos familiares**, selecciona una o varias imágenes de la fototeca y espera que se compriman. Se permite un máximo de 30 fotos, limitado también por el espacio local disponible. Se habilita automáticamente la colección Familia, que puedes activar o desactivar desde Ajustes. Puedes editar los nombres y quitar fotos sin afectar las originales. Las fotos familiares se muestran completas, sin recorte.

Importa las fotos desde la aplicación web que vaya a utilizar tu familia (si la agregaste a la pantalla de inicio, ábrela desde allí). Limpiar los datos del navegador o eliminar la aplicación web puede borrar la colección local; conserva siempre las originales. La importación de fotos y las cuotas de almacenamiento se deben verificar en el iPad 2 real.

## Administrar el álbum remoto

El propietario de la cuenta de administración puede abrir [CasaHub Admin](https://eloy785.github.io/CasaHub/admin.html) desde su celular para subir fotos comprimidas, ver el álbum y eliminar imágenes. El iPad 2 conserva su cuenta separada de solo lectura. Consulta [SUPABASE.md](SUPABASE.md).

## Datos y fotografías

- Clima: [Open-Meteo](https://open-meteo.com/).
- Partidos: [MLB](https://www.mlb.com/redsox/schedule).
- Fotografías: Wikimedia Commons. Los créditos, las licencias y los enlaces a los originales están en las fichas culturales de cada fotografía. Las imágenes se incluyen localmente para evitar solicitudes a servidores de fotografía durante el uso, y se muestran adaptando el encuadre. Consulta [los créditos completos](PHOTOGRAPHY.md).

## Tipografías

- [Space Grotesk](https://github.com/floriankarsten/space-grotesk), licencia SIL Open Font License 1.1 (regular y medium, TTF estático). Consulta [su licencia](fonts/SpaceGrotesk-OFL.txt).
- [Rajdhani](https://github.com/google/fonts/tree/main/ofl/rajdhani), licencia SIL Open Font License 1.1 (semibold, TTF estático). Consulta [su licencia](fonts/Rajdhani-OFL.txt).

Las fuentes están incluidas localmente, con alternativas del sistema por si el navegador no puede cargarlas.
