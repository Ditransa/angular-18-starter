# Angular 22 Starter Template

Plantilla Angular 22 con componentes standalone, SCSS y Tailwind CSS. El paquete npm se llama `horas-frontend` y el proyecto de Angular CLI se llama `tiempos-frontend`.

## Requisitos

- Node.js 22.24.0 para reproducir la validación. Angular 22 admite las ramas `^22.22.3`, `^24.15.0` o `^26.0.0` según la [matriz de compatibilidad](https://angular.dev/reference/versions).
- npm (validado con 11.18.0) y `package-lock.json`. Los scripts usan el CLI local.
- Google Chrome para las pruebas de Karma y Jasmine.

## Primer arranque

Si ya tienes el repositorio, comienza en su raíz. Para crear una copia de la plantilla desde el repositorio remoto, usa estos comandos.

```sh
npx degit Ditransa/angular-18-starter nombre-proyecto
cd nombre-proyecto
```

Instala las dependencias y arranca el servidor de desarrollo.

```sh
node --version
npm ci
npm run ng -- version
npm start
```

Abre [localhost:4200](http://localhost:4200/). La página inicial muestra **Hello, frontend**. El arranque en `src/main.ts` usa `appConfig` con Zone.js, el cliente HTTP y el router. La lista de rutas en `src/app/app.routes.ts` empieza vacía. El código se organiza en `core`, `features`, `layout` y `shared`.

## Validación

```sh
npm run lint
npm test -- --watch=false --browsers=ChromeHeadless
npm run build -- --configuration development
npm run build
```

La compilación predeterminada es de producción. Los archivos para IIS quedan en `dist/tiempos-frontend/browser/`, incluidos `index.html`, `favicon.ico`, `assets/` y `web.config`.

## Otros comandos

- `npm run watch` recompila en desarrollo al guardar cambios.
- `npm test` mantiene las pruebas en ejecución.
- `npm run lint:fix` aplica las correcciones automáticas de ESLint.
- `npm run format-check` comprueba el formato. `npm run format` aplica Prettier a TypeScript y HTML.

![CodeRabbit Pull Request Reviews](https://img.shields.io/coderabbit/prs/github/Mateoap238/angular-18-starter?utm_source=oss&utm_medium=github&utm_campaign=Mateoap238%2Fangular-18-starter&labelColor=171717&color=FF570A&link=https%3A%2F%2Fcoderabbit.ai&label=CodeRabbit+Reviews)
