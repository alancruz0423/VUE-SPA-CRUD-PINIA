<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>

<Navbar />

<div class="container">

<router-view />

</div>

</template>

<style>

body{
margin:0;
font-family:Arial, Helvetica, sans-serif;
background:#f5f5f5;
}

.container{
padding:20px;
}

</style>