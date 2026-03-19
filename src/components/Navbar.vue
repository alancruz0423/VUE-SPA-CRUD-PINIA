<script setup>
import { useCarritoStore } from '../stores/useCarritoStore'

const carritoStore = useCarritoStore()
</script>

<template>

<nav class="navbar">

<h2>🛒 VueShop</h2>

<div class="links">

<router-link to="/">Inicio</router-link>

<router-link to="/productos">Productos</router-link>

<router-link to="/carrito">
Carrito ({{ carritoStore.totalArticulos }})
</router-link>

</div>

</nav>

</template>

<style>

.navbar{
display:flex;
justify-content:space-between;
background:#ffe600;
padding:15px;
}

.links a{
margin:10px;
text-decoration:none;
font-weight:bold;
color:black;
}

.links a:hover{
color:#3483fa;
}

</style>