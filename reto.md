# Evaluación del Módulo 2 — Alke Wallet

**Módulo:** Fundamentos del desarrollo Front-end
**Proyecto:** Alke Wallet — Billetera digital

---

## Situación inicial

El equipo de desarrollo de una empresa fintech solicitó crear un **Front-end dinámico para una wallet digital**. La solución debe ser segura y fácil de usar, permitiendo a los usuarios administrar sus activos financieros de manera digital: iniciar sesión, agendar contactos para transferencias y realizar movimientos dentro de la plataforma.

---

## Objetivo

Desarrollar una aplicación de billetera digital que permita gestionar activos financieros de forma segura y conveniente, entregando una vista funcional con buena experiencia de usuario.

---

## Requerimientos

### Generales

- Registro e inicio de sesión con credenciales seguras
- Visualización de saldo, depósitos y retiros de fondos
- Simulación de envío de fondos a otras cuentas
- Historial completo de transacciones

### Técnicos

El frontend debe construirse con:

- **HTML** — estructura semántica
- **CSS** — estilos y responsividad
- **JavaScript** — lógica dinámica
- **Bootstrap** — diseño responsivo y componentes
- **jQuery** — manipulación del DOM e interactividad

---

## ¿Qué se evalúa?

| Aspecto | Criterio |
|---|---|
| Técnico | Legibilidad, organización y buenas prácticas del código |
| Performance | Experiencia de usuario, fluidez y usabilidad de la interfaz |

---

## Paso a paso — Lecciones

### Lección 1 — Arquitectura web

**Objetivo:** Comprender la relación Front-End / Back-End y definir la estructura del proyecto.

- Definir estructura de archivos y carpetas
- Crear `index.html` como punto de entrada
- Plantear el flujo de navegación entre pantallas
- Pantallas: `login.html`, `menu.html`

---

### Lección 2 — HTML

**Objetivo:** Diseñar la estructura base con semántica adecuada.

- Construir páginas esenciales con etiquetas semánticas
- Implementar formularios con validaciones básicas
- Crear botones y enlaces de navegación
- Incorporar contenedores para historial de transacciones y lista de contactos
- Pantallas: `deposit.html`, `sendmoney.html`, `transactions.html`

---

### Lección 3 — CSS y Responsividad

**Objetivo:** Garantizar un diseño atractivo, funcional y responsivo.

- Aplicar estilos generales y diseño responsive
- Implementar paleta de colores y tipografía fintech
- Diseño atractivo para formularios
- Optimizar visualización de datos en movimientos
- Pantallas: `login.html`, `menu.html`, `transactions.html`

---

### Lección 4 — Bootstrap

**Objetivo:** Agilizar el desarrollo UI con componentes Bootstrap.

- Aplicar componentes Bootstrap en todo el proyecto
- Usar clases Bootstrap en formularios de login y transacciones
- Barra de navegación responsive
- Botones y modales para interacción
- Componentes: formulario login, tarjetas financieras en menú, formulario de transacción

---

### Lección 5 — JavaScript

**Objetivo:** Implementar funcionalidades dinámicas con JS.

- Validación de credenciales en login
- Funciones para gestionar saldo en depósito
- Evento "Realizar depósito" en `deposit.html`
- Función para simular transferencia en `sendmoney.html`
- Visualización de transacciones recientes en `transactions.html`

---

### Lección 6 — jQuery

**Objetivo:** Integrar jQuery para mejorar interactividad y reducir código.

- Efectos visuales en la interfaz
- Autocompletar en búsqueda de contactos (`sendmoney.html`)
- Optimizar manejo de eventos y validaciones con jQuery
- Actualización dinámica del saldo tras cada transacción
- Animaciones y transiciones en `menu.html`

---

### Lección 7 — Git y GitHub

**Objetivo:** Gestionar el código con control de versiones.

- Inicializar repositorio en GitHub
- Aplicar buenas prácticas en commits con mensajes claros
- Crear y fusionar ramas por funcionalidad
- Usar Pull Requests para revisión de código

**Estructura de ramas:**

```
main                      → Código estable
feature/login             → Funcionalidad de login
feature/transacciones     → Envío y recepción de fondos
feature/depositos         → Depósitos y saldo
```

---

## Entregables

- **Código fuente** completo con todos los archivos necesarios
- **Demo funcional** que muestre: navegación, transacciones, login y gestión de usuarios
- **Subir a GitHub** y entregar el link en Moodle

---

## Portafolio

Considera subir Alke Wallet a tu portafolio, destacando las funcionalidades implementadas y tu proceso de desarrollo.

---

## Lista de tareas — Estado del proyecto

### Estructura y navegación
- [x] Estructura de archivos y carpetas definida
- [x] `index.html` como punto de entrada
- [x] Flujo de navegación entre pantallas implementado
- [x] Navbar responsivo con glassmorphism (colapso en móvil)

### Páginas HTML
- [x] `index.html` — Login y registro
- [x] `pages/menu.html` — Dashboard principal
- [x] `pages/deposit.html` — Realizar depósito
- [x] `pages/sendmoney.html` — Enviar dinero + búsqueda de contactos
- [x] `pages/transactions.html` — Historial de movimientos
- [ ] ~~`pages/accounts.html` — Gestión de cuentas bancarias~~ *(eliminado del flujo)*

### Autenticación
- [x] Registro de usuario con validación de campos
- [x] Inicio de sesión con credenciales
- [x] Persistencia de sesión en `localStorage`
- [x] Toggle mostrar / ocultar contraseña (ojo jQuery)
- [x] Cierre de sesión con modal de confirmación Bootstrap

### Administración de fondos
- [x] Visualización de saldo actual en dashboard
- [x] Depósitos con monto y descripción (sin selección de cuenta bancaria)
- [x] Actualización dinámica del saldo tras cada operación
- [x] Botones de monto rápido ($50k, $100k, $200k)
- [x] Retiros de fondos — simulados mediante transferencias (el saldo disminuye al enviar dinero)

### Envío de dinero
- [x] Buscador de contactos en tiempo real (nombre, correo, banco)
- [x] Selección de contacto mediante tarjetas interactivas
- [x] Validación de fondos suficientes antes de confirmar
- [x] Simulación de transferencia con registro en historial
- [x] Resumen de saldo restante antes de confirmar

### Historial de transacciones
- [x] Registro completo de depósitos y transferencias
- [x] Buscador en tiempo real sobre el historial
- [x] Vista de estadísticas (ingresos / egresos / total)
- [x] Lista con badges de tipo de movimiento y fecha

### Cuentas bancarias *(eliminadas del flujo de depósito)*
- [ ] ~~Agregar cuenta bancaria~~
- [ ] ~~Editar cuenta bancaria~~
- [ ] ~~Eliminar cuenta bancaria~~
- [ ] ~~Selector de cuenta en pantalla de depósito~~

### Contactos (CRUD)
- [x] Agregar contacto (nombre, correo, banco) vía modal Bootstrap
- [x] Editar contacto con modal pre-cargado
- [x] Eliminar contacto con confirmación
- [x] Auto-selección del contacto recién guardado

### CSS y diseño
- [x] Paleta de colores con variables CSS (`--grad-primary`, etc.)
- [x] Tipografía Plus Jakarta Sans (Google Fonts)
- [x] Diseño glassmorphism en navbar
- [x] Íconos con gradiente (`grad-icon`)
- [x] Balance hero con círculos decorativos
- [x] Animaciones `fade-in` y `slide-up` en toda la app
- [x] Botones de acción tipo icono (`btn-icon`)
- [x] Diseño completamente responsivo (mobile-first)

### Bootstrap 5.3
- [x] Grid system en todas las páginas
- [x] Formularios con validación visual Bootstrap
- [x] Modales para CRUD de contactos y cuentas
- [x] Navbar con colapso responsivo (`navbar-toggler`)
- [x] Badges, cards, input-groups y utilities

### JavaScript (vanilla)
- [x] `StorageManager` — capa de datos sobre `localStorage`
- [x] `AuthManager` — autenticación y validaciones
- [x] `AppManager` — routing SPA y renderizado dinámico de páginas
- [x] `UIHelpers` — helpers de formato, alertas toast e iconos

### jQuery
- [x] Cargado e integrado en el proyecto
- [x] Counter animado del saldo al cargar (menú y depósito)
- [x] Filas de transacciones con `fadeIn` escalonado
- [x] Count-up animado en estadísticas de movimientos
- [x] Pulse visual en botones de monto rápido al hacer clic
- [x] Buscador de contactos en `sendmoney.html`
- [x] Buscador de movimientos en `transactions.html`
- [x] Validación visual (`is-valid` / `is-invalid`) en campo de monto
- [x] Toggle mostrar / ocultar contraseña en formulario de login

### Git
- [x] Repositorio local inicializado (`git init`)
- [x] Commit inicial `"Wallet base"` con todos los archivos
- [x] Rama `feature/login` — auto-foco y toggle contraseña
- [x] Rama `feature/transacciones` — buscador jQuery en historial
- [x] Rama `feature/depositos` — validación visual jQuery en monto
- [x] Rama `feature-animations` — efectos counter, fadeIn, count-up
- [x] Merges a `main` con `--no-ff` (historial de ramas preservado)
- [x] Commits con mensajes descriptivos estilo `feat(scope): descripción`

### GitHub *(pendiente — requiere acción manual)*
- [ ] Crear repositorio en github.com y hacer `git push --all`
- [ ] Abrir Pull Request por cada rama `feature/*` hacia `main`
- [ ] Entregar link del repositorio en Moodle

---

## Análisis de cumplimiento

| Requerimiento del reto | Estado |
|---|---|
| Registro e inicio de sesión | ✅ Completo |
| Ver saldo disponible | ✅ Completo |
| Realizar depósitos | ✅ Completo |
| Retiros de fondos | ✅ Cubierto mediante transferencias (saldo disminuye) |
| Envío y recepción de fondos (simulado) | ✅ Completo |
| Historial de transacciones | ✅ Completo |
| HTML semántico | ✅ Completo |
| CSS + responsividad | ✅ Completo |
| JavaScript dinámico | ✅ Completo |
| Bootstrap | ✅ Completo |
| jQuery | ✅ Completo |
| Git con ramas y commits | ✅ Completo (local) |
| Repositorio en GitHub + PR | ⏳ Pendiente (subir remote) |
