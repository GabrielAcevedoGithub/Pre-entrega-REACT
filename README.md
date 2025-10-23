# pre-entrega React + Vite  

Pequeña tienda creada con React + Vite. Contiene un listado de productos estático en `public/data/products.json` y rutas básicas para ver la lista y el detalle de un producto.

## Estructura principal

- Entradas y configuración:
  - [src/main.jsx](src/main.jsx)
  - [index.html](index.html)
  - [vite.config.js](vite.config.js)
- Componentes:
  - Lista y detalle: [`ItemListContainer`](src/components/ItemListContainer/ItemListContainer.jsx), [`ItemList`](src/components/ItemList/ItemList.jsx), [`ItemDetailContainer`](src/components/ItemDetailContainer/ItemDetailContainer.jsx), [`ItemDetail`](src/components/ItemDetail/ItemDetail.jsx), [`Item`](src/components/Item/Item.jsx)
  - Navegación: [`Nav`](src/components/Nav/Nav.jsx)
- Contexto de carrito:
  - [`CartContext`](src/context/CartContext/CartContext.js), [`CartProvider`](src/context/CartContext/CartProvider.jsx), [`useCartContext`](src/context/CartContext/useCartContext.js)
- Datos de ejemplo: `public/data/products.json`

## Scripts

Instalar dependencias y ejecutar en modo desarrollo:

```sh
npm install
npm run dev
```

Otros scripts en [package.json](package.json):

- build: `npm run build`
- preview: `npm run preview`
- lint: `npm run lint`

## Rutas principales

- `/` — listado de productos (renderizado por [`ItemListContainer`](src/components/ItemListContainer/ItemListContainer.jsx))
- `/detail/:id` — detalle de producto ([`ItemDetailContainer`](src/components/ItemDetailContainer/ItemDetailContainer.jsx))

## Notas y recomendaciones

- Los datos de ejemplo están en [public/data/products.json](public/data/products.json).
- Revisar el hook de contexto: [`useCartContext`](src/context/CartContext/useCartContext.js) contiene un error (asignación incorrecta al usar `useContext`) y [`CartProvider`](src/context/CartContext/CartProvider.jsx) aún no provee estado ni funciones al contexto. Corregir antes de integrar funcionalidades de carrito.
- ESLint y configuración Vite ya están incluidos: [eslint.config.js](eslint.config.js), [vite.config.js](vite.config.js).