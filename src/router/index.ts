import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ProductosView from '../views/ProductosView.vue'
import CrearProductoView from '../views/CrearProductoView.vue'
import EditarProductoView from '../views/EditarProductoView.vue'
import CarritoView from '../views/CarritoView.vue'

const router = createRouter({
history: createWebHistory(),

routes: [

{
path: '/',
name: 'home',
component: HomeView
},

{
path: '/productos',
name: 'productos',
component: ProductosView
},

{
path: '/productos/crear',
name: 'crear',
component: CrearProductoView
},

{
path: '/productos/:id',
name: 'editar',
component: EditarProductoView
},

{
path: '/carrito',
name: 'carrito',
component: CarritoView
}

]

})

export default router