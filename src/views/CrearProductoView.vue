<script setup>

import { ref } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'

const productoStore = useProductoStore()

const producto = ref({
nombre:'',
precio:0
})

function guardar(){

productoStore.crearProducto(producto.value)

producto.value = {nombre:'',precio:0}

}

</script>

<template>

<div class="form">

<h2>Crear Producto</h2>

<input v-model="producto.nombre" placeholder="Nombre">

<input v-model.number="producto.precio" placeholder="Precio">

<button @click="guardar">Guardar</button>

</div>

</template>

<style>

.form{
width:300px;
margin:auto;
display:flex;
flex-direction:column;
gap:10px;
}

input{
padding:10px;
border-radius:5px;
border:1px solid gray;
}

button{
background:#3483fa;
color:white;
border:none;
padding:10px;
border-radius:5px;
cursor:pointer;
}

</style>