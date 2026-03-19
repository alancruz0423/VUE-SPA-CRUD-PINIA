<script setup>

import { useRoute } from 'vue-router'
import { ref } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'

const route = useRoute()
const productoStore = useProductoStore()

const producto = ref(
{ ...productoStore.obtenerProductoPorId(route.params.id) }
)

function actualizarProducto(){

productoStore.actualizarProducto(route.params.id, producto.value)

}

</script>

<template>

<h2>Editar Producto</h2>

<input v-model="producto.nombre">

<input v-model.number="producto.precio">

<button @click="actualizarProducto">
Actualizar Producto
</button>

</template>