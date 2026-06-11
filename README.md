# Bloque Sovietico - App movil

App movil 100% offline para seguir el bloque de 14 dias de boxeo - escuela sovietica adaptado a pie plano. Toda la informacion de los dos PDFs (guia + manual tecnico) queda dentro del telefono.

Por dentro es una PWA elegante (HTML/CSS/JS vanilla) empaquetada como APK Android mediante un WebView nativo minimo. El APK se compila en **GitHub Actions** - no necesitas Android Studio, ni JDK, ni Node, ni hosting. Solo una cuenta de GitHub.

---

## Estructura del proyecto

```
Entrenamiento/
├── index.html           PWA - pantalla principal
├── styles.css           Tema oscuro elegante, acento rojo
├── app.js               Navegacion, progreso, autoevaluacion
├── data.js              Calendario + 7 sesiones + 9 ejercicios
├── manifest.webmanifest Metadatos PWA
├── sw.js                Service worker (solo activo si se sirve por HTTP)
├── icon.svg
├── icon-192.png
├── icon-512.png
├── android/             Wrapper WebView nativo (Kotlin + Gradle)
│   ├── settings.gradle.kts
│   ├── build.gradle.kts
│   ├── gradle.properties
│   └── app/
│       ├── build.gradle.kts
│       └── src/main/
│           ├── AndroidManifest.xml
│           ├── java/com/bloque/sovietico/MainActivity.kt
│           └── res/
│               ├── values/{strings,colors,themes}.xml
│               ├── mipmap-anydpi-v26/ic_launcher.xml
│               └── drawable/{ic_launcher_background,ic_launcher_foreground}.xml
└── .github/workflows/
    ├── build-apk.yml       Compila y firma el APK en cada push
    └── setup-keystore.yml  Genera la clave de firma una sola vez
```

El wrapper carga los archivos web bajo el origen seguro `https://appassets.androidplatform.net/assets/web/index.html` usando `WebViewAssetLoader` de AndroidX. Eso garantiza `localStorage` persistente, sin problemas de CORS ni de `file://`. La app no abre ninguna URL externa: vive entera dentro del APK.

---

## Como generar el APK por primera vez

### 1. Subir el proyecto a GitHub

Desde PowerShell, dentro de la carpeta `Entrenamiento`:

```powershell
git init
git add .
git commit -m "Bloque Sovietico - version inicial"
git branch -M main
```

Crear un repo nuevo en https://github.com/new (privado o publico, da igual), y desde PowerShell:

```powershell
git remote add origin https://github.com/TU_USUARIO/bloque-sovietico.git
git push -u origin main
```

### 2. Esperar el build

En cuanto haces push, el workflow `Build APK` arranca solo. Lo seguis desde la pestaña **Actions** del repo. Tarda ~2-3 minutos.

Cuando termina, dentro del run aparece un artifact llamado `bloque-sovietico-apk`. Lo descargas (es un zip), lo descomprimes, y adentro esta el `.apk`.

### 3. Instalar en el celular

- Pasa el `.apk` al celular por cable USB, Bluetooth, Telegram, WhatsApp, o el medio que sea.
- En el telefono, abri el archivo. Android va a pedir que actives "Instalar apps de origenes desconocidos" para el explorador o app desde la que lo abriste; lo confirmas.
- La app queda en el cajon como cualquier otra. Funciona sin internet desde el primer tap.

---

## Para que las actualizaciones se instalen encima de la version vieja

Si no haces el paso de keystore, cada build firma con la clave debug autogenerada de GitHub Actions, que cambia entre runs. Esto significa que solo podes actualizar desinstalando primero (perdes el progreso guardado).

Para tener firma estable y poder reinstalar encima sin perder datos:

### 1. Generar la clave de firma

En el repo de GitHub, pestaña **Actions** -> workflow `Setup Keystore` -> boton "Run workflow". Te pide:
- **store_password**: contrasena que vos elegis para el keystore (8+ caracteres). Anotala.
- **key_password**: contrasena de la clave (puede ser la misma). Anotala.
- **key_alias**: dejalo en `bloque`.
- **validity_years**: dejalo en `30`.

Corre el workflow. Cuando termina, en la pagina del run hay dos artifacts:
- `release-keystore` -> archivo binario `release.keystore`. **Guardalo offline en al menos dos lugares**: si lo perdes, no podes publicar updates instalables.
- `release-keystore-base64` -> archivo de texto con el keystore codificado, listo para pegar.

### 2. Cargar los secrets en GitHub

En el repo: **Settings -> Secrets and variables -> Actions -> New repository secret**. Crear estos cuatro:

| Nombre | Valor |
|---|---|
| `KEYSTORE_BASE64` | el contenido entero del archivo `release.keystore.base64` |
| `KEYSTORE_PASSWORD` | la `store_password` que ingresaste |
| `KEY_ALIAS` | `bloque` |
| `KEY_PASSWORD` | la `key_password` que ingresaste |

### 3. Volver a correr Build APK

Pestaña Actions -> workflow `Build APK` -> "Run workflow". El nuevo APK queda firmado con la clave estable. Como es la primera version firmada, hay que desinstalar la anterior una sola vez antes de instalar esta. A partir de aca, cada push genera una APK que se instala encima sin tocar el `localStorage`.

---

## Actualizar el contenido de la app

Editas cualquier archivo del root (`index.html`, `styles.css`, `app.js`, `data.js`), commit + push, esperas ~3 min, descargas el nuevo APK del run, lo instalas encima en el telefono. El `versionCode` lo incrementa el workflow automaticamente con el numero de run.

---

## Como probarla sin generar APK (modo PWA en navegador)

Para iterar rapido en la PC antes de hacer push:

```powershell
python -m http.server 8080
```

Abrir http://localhost:8080 en Chrome. Tambien funciona desde el celular conectado a la misma Wi-Fi usando la IP local del PC (`ipconfig` para verla).

---

## Notas

- Disenada para una sola persona: sin login, sin sincronizacion, todo en `localStorage`.
- Pensada para Android 7+ (`minSdk = 24`). Cualquier Motorola moderno la corre sin problema.
- El WebView usa el System WebView del telefono, que en Android 11+ se actualiza solo por Play Store.
- Este plan es una guia general y no sustituye la valoracion de un medico deportivo o fisioterapeuta.
