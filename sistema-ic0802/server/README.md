# Backend de autenticación

Este directorio contiene un backend básico en Express para manejar registro y login con MongoDB.

## Configuración

1. Copia `.env.example` a `.env`.
2. Ajusta `MONGODB_URI` a tu conexión de MongoDB.

## Instalar dependencias

```bash
cd server
npm install
```

## Ejecutar el servidor

```bash
npm run dev
```

El backend escuchará por defecto en `http://localhost:4000` y el frontend Vite usa proxy en `/api`.
