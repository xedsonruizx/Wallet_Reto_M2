# Alke Wallet

Aplicación de billetera digital desarrollada como proyecto integrador del **Módulo 2 — Fundamentos del desarrollo Front-end** (curso Java Fullstack).

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica de páginas |
| CSS3 + Bootstrap 5.3 | Estilos, layout responsivo, componentes |
| JavaScript (ES6+) | Lógica de negocio, SPA routing, CRUD |
| jQuery 3.6 | Manipulación DOM, eventos |
| Font Awesome 6.4 | Iconografía |
| Google Fonts (Plus Jakarta Sans) | Tipografía |
| localStorage | Persistencia de datos (sin backend) |

---

## Funcionalidades

- **Autenticación** — registro e inicio de sesión con validación de credenciales
- **Dashboard** — saludo personalizado, saldo en tiempo real y últimas transacciones
- **Depósitos** — selección de cuenta bancaria, monto con botones rápidos y descripción
- **Envío de dinero** — selección de contacto, monto, descripción y resumen de saldo
- **Movimientos** — historial completo con filtros y estadísticas
- **Cuentas bancarias (CRUD)** — agregar, editar y eliminar cuentas vinculadas
- **Contactos (CRUD)** — gestión de destinatarios con nombre, correo y banco desde la pantalla de envío
- **Navbar responsivo** — glassmorphism con colapso en móvil
- **Confirmación de cierre de sesión** — modal Bootstrap antes de cerrar sesión

---

## Estructura del proyecto

```
Wallet_Reto_M2/
│
├── index.html               # Punto de entrada (login / registro)
│
├── pages/
│   ├── menu.html            # Dashboard principal
│   ├── deposit.html         # Realizar depósito
│   ├── sendmoney.html       # Enviar dinero + gestión de contactos
│   ├── transactions.html    # Historial de movimientos
│   └── accounts.html        # Gestión de cuentas bancarias
│
└── assets/
    ├── css/
    │   └── style.css        # Estilos custom (glassmorphism, gradientes, animaciones)
    └── js/
        ├── storage.js       # Capa de datos — CRUD sobre localStorage
        ├── auth.js          # Autenticación, validaciones, UIHelpers
        └── app.js           # AppManager — routing y renderizado de páginas
```

---

## Cómo ejecutar

1. Clona o descarga el repositorio
2. Abre `index.html` directamente en el navegador (no requiere servidor)

> No se necesita instalar dependencias. Todos los recursos externos se cargan vía CDN.

---

## Credenciales de prueba

| Campo | Valor |
|---|---|
| Correo | `juan@example.com` |
| Contraseña | `password123` |

---

## Capturas

![Vista principal](Screenshot_3.png)

---

## Autor

Desarrollado por **Edson Ruiz** como entregable del Módulo 2 — Bootcamp Java Fullstack.
