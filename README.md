# JS — Entrega de ejercicios 1

Repositorio para la **aprobación** de 9 ejercicios del **Máster de ConquerBlocks**.  
Cada ejercicio está hecho en **JavaScript (vanilla)** con su **HTML** y **JS** separados.

## Estructura del proyecto
- `index.html` — Índice con enlaces a cada ejercicio.
- `ejercicio1/` … `ejercicio9/` — Carpeta por ejercicio. Dentro de cada una:
  - `js_ejercicio_#.html` — Página del ejercicio (HTML).
  - `js_ejercicio#.js` — Lógica del ejercicio (JS).

> Nota: en los nombres, el HTML lleva guion bajo antes del número (`js_ejercicio_1.html`), y el JS no (`js_ejercicio1.js`).

## Cómo ejecutar
1. Abre `index.html` en tu navegador (o usa *Live Server* en VS Code).
2. Entra en el ejercicio que quieras desde el índice.
3. El HTML de cada ejercicio carga su JS con `defer`, así que el DOM está listo al ejecutar.

## Lista de ejercicios
1. **Cambiador de color** — Botón que genera un color HEX aleatorio y lo aplica al fondo.
2. **Contador de clics** — Incrementa y muestra el total de clics.
3. **Lista dinámica** — Añadir ítems con botón/Enter y eliminarlos con delegación de eventos.
4. **Filtro en tiempo real** — Filtra `<li>` según lo que se escribe en un `<input>`.
5. **Calculadora sencilla** — Suma, resta, multiplicación y división (validaciones y división por cero).
6. **Temporizador** — Iniciar, pausar y reiniciar (formato `HH:MM:SS`).
7. **Generador de contraseñas** — Longitud configurable; garantiza minúscula, mayúscula, número y símbolo.
8. **Contador de palabras y caracteres** — Caracteres sin espacios y palabras por separadores en blanco.
9. **To-do con localStorage** — Añadir, marcar/desmarcar y limpiar completadas (persistencia).

## Notas técnicas
- JavaScript he usado el **modo estricto** (`"use strict"`).
- Sin dependencias externas; todo funciona **offline**.
- `localStorage` se usa únicamente en el ejercicio 9 como se pide en los enunciados.
- En el ejercicio 5, los decimales con coma se normalizan a punto antes de parsear.
