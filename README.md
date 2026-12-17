# HidratateApp

Trabajo de **Plataformas de Desarrollo** de la carrera de Analista en Sistemas.

HidratateApp es una aplicación para anotar el agua que tomamos durante el día y llevar un seguimiento de nuestros consumos. La empezamos como una aplicación en React para el segundo parcial y, para el final, estamos agregando una API con Node.js y Express.

## Cómo está organizado

- **frontend/**: la aplicación web hecha con React y Vite.
- **backend/**: el servidor Express y la conexión a PostgreSQL mediante Prisma.

## Funcionalidades del frontend

- Inicio y cierre de sesión con cuentas de prueba.
- Dos tipos de usuario: administrador y usuario común.
- Registro de consumos de agua en mililitros.
- Progreso de la meta diaria e historial por fecha.
- Configuración de la meta y los recordatorios.
- Administración de usuarios desde una cuenta de administrador.

## Ejecutar el frontend

Hay que tener Node.js instalado. Desde la carpeta del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Después se puede abrir la dirección que aparece en la terminal, normalmente `http://localhost:5173`.

## Ejecutar el backend

Para levantar la base de datos usamos Docker Compose. Desde otra terminal:

```bash
cd backend
docker compose up -d
npm install
```

Copiar `.env.example` como `.env` dentro de `backend/` y agregar la conexión a la base de datos:

```env
PUERTO=3000
ORIGEN_FRONTEND=http://localhost:5173
DATABASE_URL="postgresql://hidratate:hidratate_local@localhost:5432/hidratateapp"
```

Luego ejecutar:

```bash
npm run db:generar
npm run db:migrar
npm run dev
```

Para comprobar que el servidor y la base de datos responden:

- `http://localhost:3000/api/salud`
- `http://localhost:3000/api/base-datos/estado`