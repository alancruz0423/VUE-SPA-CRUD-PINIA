<script setup>

import { useCarritoStore } from '../stores/useCarritoStore'

const carritoStore = useCarritoStore()

</script>

<template>

<h2>Carrito de compras 🛒</h2>

<div v-if="carritoStore.carrito.length===0">

<p>Tu carrito está vacío</p>

</div>

<div
class="item"
v-for="producto in carritoStore.carrito"
:key="producto.id">

<p>{{ producto.nombre }}</p>

<p>$ {{ producto.precio }}</p>

<button
@click="carritoStore.eliminarDelCarrito(producto.id)">
Eliminar
</button>

</div>

<h3>Total: $ {{ carritoStore.totalPrecio }}</h3>

<button
class="vaciar"
@click="carritoStore.vaciarCarrito()">
Vaciar carrito
</button>

</template>

<style>

.item{
display:flex;
justify-content:space-between;
padding:10px;
margin:10px;
border-bottom:1px solid gray;
}

.vaciar{
background:red;
color:white;
border:none;
padding:10px;
border-radius:5px;
cursor:pointer;
}

</style>