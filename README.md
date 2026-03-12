# Inventario CRUD — .NET 10 + React 19

Aplicación full-stack de gestión de inventario de productos con operaciones CRUD completas. Backend en ASP.NET Core con SQLite y frontend en React con Vite.

---

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19, Vite 8, CSS puro |
| Backend | ASP.NET Core (.NET 10) |
| Base de datos | SQLite (via Entity Framework Core 10) |
| API | REST JSON |

---

## Características

- **CRUD completo** — Crear, leer, actualizar y eliminar productos
- **Búsqueda en tiempo real** por nombre o categoría
- **Ordenado** por nombre, precio o stock
- **Métricas de inventario** — total de productos, stock, categorías y valor estimado
- **Alertas de stock bajo** — indicador visual cuando el stock es ≤ 5 unidades
- **Modal de confirmación** al eliminar (sin `window.confirm`)
- **Toasts** de éxito y error con auto-cierre
- **Skeleton loaders** animados durante la carga
- **Diseño responsivo** — funciona en desktop y móvil
- **Datos de ejemplo** — 8 productos cargados automáticamente al iniciar

---

## Requisitos previos

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)

---

## Instalación y uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/crud-dotnet-react.git
cd crud-dotnet-react
```

### 2. Levantar el backend

```bash
cd backend
dotnet run
```

El servidor arranca en `http://localhost:5000`. La base de datos SQLite se crea automáticamente en el primer arranque junto con 8 productos de ejemplo.

### 3. Levantar el frontend

Abre una segunda terminal:

```bash
cd frontend
npm install
npm run dev
```

La app queda disponible en `http://localhost:5173`.

> El dev server de Vite hace proxy automático de `/api/*` al backend en el puerto 5000, por lo que no hay que configurar CORS manualmente en desarrollo.

---

## Estructura del proyecto

```
crud-dotnet-react/
├── backend/
│   ├── Controllers/
│   │   └── ProductsController.cs   # Endpoints REST
│   ├── Data/
│   │   └── AppDbContext.cs          # Contexto de EF Core
│   ├── Models/
│   │   └── Product.cs               # Modelo de datos
│   └── Program.cs                   # Configuración y seed
│
└── frontend/
    └── src/
        ├── App.jsx                  # Componente principal
        ├── App.css                  # Estilos del componente
        └── index.css                # Variables CSS y estilos globales
```

---

## API — Endpoints

Base URL: `http://localhost:5000/api`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/products` | Listar todos los productos |
| `GET` | `/products/{id}` | Obtener un producto por ID |
| `POST` | `/products` | Crear un nuevo producto |
| `PUT` | `/products/{id}` | Actualizar un producto |
| `DELETE` | `/products/{id}` | Eliminar un producto |

### Esquema del producto

```json
{
  "id": 1,
  "name": "Café Santo Domingo",
  "category": "Café",
  "price": 180.00,
  "stock": 40,
  "description": "Café molido premium dominicano.",
  "createdAt": "2025-01-01T00:00:00Z"
}
```

**Validaciones:**
- `name` — requerido, máx. 120 caracteres
- `category` — requerido, máx. 80 caracteres
- `price` — requerido, rango `0 – 999,999.99`
- `stock` — requerido, entero ≥ 0
- `description` — opcional, máx. 240 caracteres

---

## Scripts disponibles

### Frontend

```bash
npm run dev       # Servidor de desarrollo
npm run build     # Build de producción (genera /dist)
npm run preview   # Vista previa del build
npm run lint      # Linter ESLint
```

### Backend

```bash
dotnet run        # Ejecutar en modo desarrollo
dotnet build      # Compilar
dotnet publish    # Publicar para producción
```

---

## Build de producción

```bash
# 1. Compilar el frontend
cd frontend
npm run build

# 2. Publicar el backend
cd ../backend
dotnet publish -c Release -o ./publish
```

El build del frontend genera archivos estáticos en `frontend/dist/`. Para producción, configura el backend para servir esos archivos estáticos o despliégalos por separado en un CDN.

---

## Licencia

MIT
