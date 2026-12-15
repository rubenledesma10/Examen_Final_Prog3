# Examen Final – Programación III

Sistema full stack para administrar los productos de una tienda.

- **Backend:** NestJS + GraphQL (Apollo, code first) + MongoDB (Mongoose).
- **Frontend:** React + Vite + Apollo Client.

## Estructura

```
backend/            API NestJS + GraphQL
frontend/           Interfaz React
ejercicio _logica/  Enunciado 1 (lógica de programación)
```

## Requisitos

- Node.js 20 o superior
- MongoDB corriendo en `localhost:27017`

## Ejecución

### 1. Base de datos

Iniciar el servicio de MongoDB. En Windows:

```powershell
Start-Service MongoDB
```

Por defecto el backend se conecta a `mongodb://localhost:27017/tienda`. Para usar otra base, definir la variable `MONGO_URI`:

```powershell
$env:MONGO_URI = "mongodb://localhost:27017/otra_base"
```

### 2. Backend

```bash
cd backend
npm install
npm run start:dev
```

La API queda en `http://localhost:3000/graphql`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

La interfaz queda en `http://localhost:5173`. El backend debe estar corriendo.

## API GraphQL

| Operación | Tipo | Descripción |
|---|---|---|
| `products` | Query | Lista todos los productos |
| `product(id)` | Query | Devuelve un producto por ID |
| `createProduct(input)` | Mutation | Registra un producto |
| `updateStock(input)` | Mutation | Actualiza el stock de un producto |

Ejemplos:

```graphql
mutation {
  createProduct(input: { name: "Mouse", price: 1500, stock: 10 }) {
    id
    name
    price
    stock
  }
}

query {
  products {
    id
    name
    price
    stock
  }
}

mutation {
  updateStock(input: { id: 1, stock: 25 }) {
    id
    stock
  }
}
```

### Validaciones

- El precio no puede ser negativo.
- El stock no puede ser menor que cero.
- Si el producto no existe, se devuelve el error `Producto <id> no encontrado`.

## Frontend

- Listado de productos con nombre, precio y stock.
- Buscador por nombre.
- Indicador visual de stock: "Con stock" o "Agotado".
- Formulario para registrar productos.
- Estados de carga y de error.

Los componentes (`components/`) solo muestran datos. El consumo de GraphQL está separado en `graphql/` (cliente y queries) y en el hook `hooks/useProducts.js`.

## Patrones de diseño

### Repository

`ProductsRepository` encapsula el acceso a MongoDB. `ProductsService` contiene la lógica de negocio y no conoce cómo se guardan los datos: solo llama a `findAll`, `findById`, `create` y `updateStock`. Si cambia la base de datos, solo se reemplaza el repository.

### Strategy (políticas de descuento)

No está implementado en el código. Se incorporaría así:

1. Definir una interfaz común:

   ```ts
   interface DiscountStrategy {
     apply(price: number): number;
   }
   ```

2. Crear una clase por política:
   - `NoDiscountStrategy`: devuelve `price`.
   - `TenPercentDiscountStrategy`: devuelve `price * 0.9`.
   - `TwentyPercentDiscountStrategy`: devuelve `price * 0.8`.

3. `ProductsService` recibe la estrategia por inyección de dependencias y llama a `strategy.apply(product.price)` sin saber cuál es.

4. Para elegir la política en tiempo de ejecución, un `DiscountStrategyFactory` devuelve la estrategia según un tipo (`NONE`, `TEN`, `TWENTY`).

Ventajas: para agregar una política nueva se crea otra clase sin modificar el service (principio abierto/cerrado), y se evita un `if/else` por cada tipo de descuento.

## Enunciado 1 – Lógica

La resolución está en `ejercicio _logica/logica.ts`.

## Control de versiones

Se trabajó con una rama por funcionalidad, integradas mediante Pull Request:

- `feature/backend-productos`: API de productos con NestJS y GraphQL.
- `feature/frontend-productos`: interfaz React con Apollo Client.
- `feature/backend-mongodb`: persistencia con MongoDB.
- `feature/ejercicio-logica`: ejercicio de lógica.
- `feature/readme`: documentación.

Los commits siguen el formato `tipo: descripción` (`feat`, `fix`, `docs`).

## Uso de Inteligencia Artificial

Herramienta utilizada: **Claude** (Claude Code, de Anthropic).

Se usó para:

- Generar la estructura inicial del backend y del frontend.
- Escribir y refactorizar código del módulo de productos, el repository y los componentes React.
- Integrar MongoDB con Mongoose.
- Detectar y corregir errores (dependencias de Apollo, CORS, error de lint en el hook).
- Redactar este README.

Todo el código fue probado: se ejecutaron las queries y mutations contra el backend, se verificó la persistencia reiniciando el servidor, y se comprobaron el build y el lint del frontend.
