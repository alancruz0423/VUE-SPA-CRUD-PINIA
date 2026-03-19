<template>

<div class="home">

<h1>Bienvenido a VueShop</h1>

<p>Proyecto SPA con Vue Router + Pinia</p>

<router-link to="/productos">

<button class="btn">Ir a Productos</button>

</router-link>

</div>

</template>

<style>

.home{
text-align:center;
margin-top:80px;
}

.btn{
padding:15px 25px;
background:#3483fa;
color:white;
border:none;
border-radius:10px;
cursor:pointer;
}

</style>