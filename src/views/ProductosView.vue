<script setup>

import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore = useCarritoStore()

</script>

<template>

<h2>Productos</h2>

<router-link to="/productos/crear">
<button class="crear">Crear Producto</button>
</router-link>

<div class="grid">

<div
class="card"
v-for="producto in productoStore.productos"
:key="producto.id">

<h3>{{ producto.nombre }}</h3>

<p>$ {{ producto.precio }}</p>

<button
@click="carritoStore.agregarAlCarrito(producto)">
Agregar al carrito
</button>

<router-link :to="'/productos/' + producto.id">

<button>Editar</button>

</router-link>

<button
@click="productoStore.eliminarProducto(producto.id)">
Eliminar
</button>

</div>

</div>

</template>

<style>

.grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
gap:20px;
margin-top:20px;
}

.card{
background:white;
padding:20px;
border-radius:10px;
box-shadow:0 2px 10px rgba(0,0,0,0.2);
text-align:center;
}

.crear{
margin:10px;
padding:10px;
background:green;
color:white;
border:none;
border-radius:5px;
}

</style>