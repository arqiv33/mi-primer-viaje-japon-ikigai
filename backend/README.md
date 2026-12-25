# Base de datos de itinerarios (Google Sheets + Apps Script)

Esta parte guarda cada itinerario con su código (por ejemplo `IKG-7KQ2-M4PX`). Los cambios se guardan automáticamente y no se pierden al cerrar la app.

- **Tú editas** el itinerario desde la app, con la clave que solo tú conoces.
- **El cliente** recibe un enlace de solo lectura: ve el mismo itinerario, pero no puede cambiarlo.

La base de datos es una hoja de Google Sheets que tú controlas con tu cuenta de Google. Nadie más tiene acceso a ella.

## Parte 1: crear la hoja

1. Entra a **sheets.google.com** con tu cuenta de Google.
2. Haz clic en **+ Vacío** para crear una hoja nueva.
3. Ponle el nombre **Base de datos Ikigai**.

## Parte 2: pegar el código

1. En la hoja, haz clic en el menú **Extensiones** y luego en **Apps Script**.
2. Se abrirá un editor con un texto de ejemplo. Selecciónalo todo (**Ctrl + A** o **Cmd + A**) y bórralo.
3. Abre el archivo **backend/apps-script/Code.gs** del proyecto, copia todo su contenido y pégalo en el editor.
4. Haz clic en el ícono de disco (**Guardar proyecto**). Ponle un nombre, por ejemplo **Ikigai backend**.

## Parte 3: crear tu clave de edición

1. En el editor de Apps Script, en el menú de la izquierda, haz clic en el ícono de **engrane** (**Configuración del proyecto**).
2. Baja hasta **Propiedades del script** y haz clic en **Agregar propiedad del script**.
3. En **Propiedad** escribe exactamente: `CLAVE_ADMIN`
4. En **Valor** escribe tu clave. Elige una clave larga que solo tú conozcas.
5. Haz clic en **Guardar propiedades del script**.

Esta clave es la que te pedirá la app cuando guardes cambios por primera vez en cada dispositivo.

## Parte 4: publicar como aplicación web

1. En el editor, haz clic en **Implementar** (arriba a la derecha) y luego en **Nueva implementación**.
2. Haz clic en el ícono de engrane junto a **Seleccionar tipo** y elige **Aplicación web**.
3. En **Descripción** escribe `Versión 1`.
4. En **Ejecutar como** elige **Yo**.
5. En **Quién tiene acceso** elige **Cualquier persona**.
6. Haz clic en **Implementar**. Si pide permisos, acéptalos con tu cuenta.
7. Copia la **URL de la aplicación web**. Termina en `/exec`. Esta es la dirección del backend.

**Importante:** cada vez que cambies el código en Apps Script, debes hacer **Implementar → Administrar implementaciones → Editar (lápiz) → Nueva versión → Implementar**. Si no lo haces, el cambio no se aplica.

## Parte 5: conectar la app con el backend

1. Entra al repositorio de GitHub y abre el archivo **src/config/backend.ts**.
2. Haz clic en el ícono de lápiz (**Edit this file**).
3. Reemplaza la línea `export const BACKEND_URL = '';` por esta, con la URL que copiaste:

```
export const BACKEND_URL = 'https://script.google.com/macros/s/TU-CODIGO/exec';
```

4. Haz clic en **Commit changes** y confirma con **Commit changes** otra vez.

Cuando GitHub publique la actualización (uno o dos minutos), la app guardará en la hoja de Google Sheets.

## Parte 6: crear un itinerario y compartirlo

1. Abre la webapp. Si no tiene código, verás **Modo prueba**. Haz clic en **Crear itinerario**.
2. Aparecerá un código como `IKG-7KQ2-M4PX`. Esa es la identificación del itinerario.
3. Trabaja normalmente. Los cambios se guardan solos (verás el mensaje **Guardado**).
4. Para entregar el itinerario al cliente, haz clic en **Enlace para el cliente**, copia el enlace y envíaselo. El cliente lo abre en modo solo lectura.

Para volver a abrir un itinerario, usa el enlace que tú guardaste (el que tiene `?itinerario=CODIGO`).

## Límites que conviene conocer

- Quien tenga el **enlace para el cliente** puede ver el itinerario. Para no adivinar códigos, cada uno es aleatorio y largo, pero no es una contraseña. No pongas datos sensibles en la ficha (por ejemplo, números de tarjeta o pasaporte).
- Un itinerario muy grande puede exceder el límite de una celda de Google Sheets (50,000 caracteres). Con un viaje normal no ocurre.
- El backend no tiene copias de seguridad propias. Google Sheets guarda su historial de versiones en **Archivo → Historial de versiones**.


## Actualización: gastos que puede registrar el cliente

Si ya configuraste el backend, debes actualizar el código una vez para que el cliente pueda registrar gastos.

1. Abre tu hoja **Base de datos Ikigai** y entra a **Extensiones → Apps Script**.
2. Selecciona todo el código (**Ctrl + A** o **Cmd + A**), bórralo y pega el contenido nuevo de **backend/apps-script/Code.gs**.
3. Haz clic en **Guardar proyecto** (ícono de disco).
4. Haz clic en **Implementar → Administrar implementaciones**.
5. Haz clic en el ícono de lápiz de la implementación activa.
6. En **Versión**, elige **Nueva versión**.
7. Haz clic en **Implementar**.

La dirección `/exec` no cambia, así que no tienes que modificar la app.
