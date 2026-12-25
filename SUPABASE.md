# Álbum familiar privado con Supabase

CasaHub conserva las fotos culturales y la colección familiar local. El álbum remoto es una colección adicional, opcional y privada. El iPad consulta hasta 100 fotos JPEG o PNG cada dos minutos y descarga únicamente la que toca mostrar.

## Proyecto CasaHub ya configurado

El proyecto y el bucket privado ya existen. CasaHub trae la URL y la clave **publicable** de este proyecto precargadas. Solo falta crear la cuenta de lectura, configurar su política y conectarla. Si reutilizas el código con otro proyecto, sigue todos los pasos de esta guía.

- [Administrar usuarios de CasaHub](https://supabase.com/dashboard/project/kzzzrzmdckrypvwgcloe/auth/users)
- [Álbum familiar privado](https://supabase.com/dashboard/project/kzzzrzmdckrypvwgcloe/storage/buckets/family-photos)

## 1. Crear un proyecto y una cuenta de lectura

1. Crea un proyecto dedicado a CasaHub en [Supabase](https://supabase.com/dashboard).
2. En Authentication → Users, crea una cuenta de email y contraseña exclusivamente para el iPad. Confirma el correo desde el panel si es necesario. No uses la cuenta de administrador ni compartas la contraseña por mensajes.
3. Copia el UUID de ese usuario (no la contraseña).
4. Puedes desactivar los registros públicos de nuevos usuarios en Authentication si este proyecto no necesita registros.

## 2. Crear el álbum privado

En Storage, crea un bucket llamado exactamente `family-photos`.

- Public bucket: **desactivado**.
- Tamaño máximo por archivo: 2 MB (2,097,152 bytes).
- Tipos permitidos: `image/jpeg`, `image/png`.
- Sube las fotos a la raíz del bucket, sin subcarpetas. Usa nombres descriptivos de archivo. JPG/JPEG/PNG solamente; convierte HEIC a JPEG antes de subirlo.

## 3. Limitar la lectura al usuario del iPad

En SQL Editor, reemplaza `UUID_DEL_USUARIO` con el UUID real de la cuenta de lectura y ejecuta:

```sql
create policy "CasaHub viewer"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'family-photos'
  and (select auth.uid()) = 'UUID_DEL_USUARIO'::uuid
);
```

No añadas políticas públicas ni de escritura para esta cuenta. Verifica que el bucket esté privado, que no existan otras políticas de Storage que concedan acceso más amplio a este bucket (las políticas permisivas se combinan con OR) y que una cuenta distinta no pueda listar o descargar el álbum. Tú administras los archivos desde el Dashboard; el usuario del iPad solo puede consultar y descargar.

## 4. Conectar CasaHub

En Settings → API Keys (o el cuadro Connect del proyecto), copia el Project URL y la clave **Publishable** (`sb_publishable_...`). No uses ni compartas `sb_secret_...`, `service_role`, contraseña de base de datos ni credenciales de administrador.

Abre CasaHub desde el icono de la pantalla de inicio del iPad. Fotos familiares → Álbum familiar en la nube:
- Introduce el Project URL y la clave publicable.
- Inicia sesión con el correo y contraseña de solo lectura que creaste.
- Habilita Mantener sesión en este dispositivo de confianza si quieres que se reconecte al reabrir CasaHub; la contraseña no se conserva. Los tokens se guardan localmente y cualquier script de confianza que compartas en el mismo origen web podría acceder a ellos. Usa una cuenta dedicada y evita alojar código no confiable en ese mismo origen.
- Pulsa Conectar álbum. La colección Familia en la nube se activa automáticamente; puedes desactivarla en Ajustes o incluirla junto con Oaxaca, Chihuahua, Boston y Familia local.

Para subir, renombrar o borrar fotografías, usa Storage → family-photos desde tu cuenta administrativa de Supabase en el teléfono o la computadora. La lista se actualiza cada dos minutos mientras CasaHub está abierto. También hay un botón Sincronizar ahora. No se almacenan copias permanentes de las fotografías remotas en el dispositivo. CasaHub conserva temporalmente hasta 10 imágenes comprimidas (12 MiB como máximo) en memoria para evitar descargas repetidas; se eliminan las copias de memoria al cerrar sesión o al detectar que se quitaron del álbum.

## Panel de administración móvil

Abre [CasaHub Admin](https://eloy785.github.io/CasaHub/admin.html) desde el celular o iPad moderno. Inicia sesión con la segunda cuenta autorizada para administrar el álbum. No uses la cuenta de lectura del iPad de casa.

- Elige varias imágenes y, si quieres, asigna un nombre. El panel las convierte a JPEG y reduce su tamaño a un máximo de 1.8 MB por imagen, con una dimensión máxima de 2048 px y codificación JPEG de alta calidad. Los originales no cambian; el procesamiento con canvas no conserva los metadatos EXIF de origen.
- Puedes ver las fotografías privadas y eliminarlas del álbum previa confirmación. Los archivos que ya existían continúan disponibles.
- Las sesiones del administrador solo viven en memoria y se pierden al recargar o cerrar la pestaña. No se guardan contraseñas ni tokens de administración en el almacenamiento local.
- Se utiliza la clave publicable; las políticas de Storage identifican por UUID a las cuentas. El administrador tiene SELECT, INSERT y DELETE únicamente en el bucket familiar. La cuenta del iPad mantiene únicamente SELECT. No se conceden permisos a usuarios anónimos ni de sobrescritura.
- Límite de 100 fotos para el álbum de CasaHub. La página de administración está diseñada para navegadores actuales; el iPad 2 solo necesita la página principal.

## Comprobaciones y limitaciones

El álbum solo funciona con conexión a Internet y una sesión autorizada. Si Supabase no responde, las fotos locales y culturales siguen disponibles; la sesión vuelve a intentar la sincronización. Para proteger el rendimiento del iPad 2, se limita el álbum remoto a 100 fotos raíz y a 2 MB por imagen. El código usa XMLHttpRequest, JavaScript ES5 y Blob URLs, sin SDK moderno ni enlaces públicos de fotos. La lógica se probó con respuestas simuladas de Supabase; falta verificar el servicio real y la compatibilidad TLS/CORS/Blob de Safari de iOS 9.

Referencias oficiales:
- [Storage buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals)
- [Access control](https://supabase.com/docs/guides/storage/security/access-control)
- [API keys](https://supabase.com/docs/guides/getting-started/api-keys)
