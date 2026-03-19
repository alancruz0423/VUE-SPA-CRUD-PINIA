import { defineStore } from 'pinia'

export const useProductoStore = defineStore('productos', {

state: () => ({
productos: [
{ id: 1, nombre: "Laptop", precio: 15000 },
{ id: 2, nombre: "Mouse", precio: 300 },
{ id: 3, nombre: "Teclado", precio: 800 },
{ id: 4, nombre: "Monitor", precio: 4000 },
{ id: 5, nombre: "Audifonos", precio: 1200 }
]
}),

actions: {

crearProducto(producto){
producto.id = Date.now()
this.productos.push(producto)
},

actualizarProducto(id, producto){
const index = this.productos.findIndex(p => p.id == id)
this.productos[index] = { ...producto, id }
},

eliminarProducto(id){
this.productos = this.productos.filter(p => p.id != id)
}

},

getters: {

obtenerProductoPorId: (state) => (id) => {
return state.productos.find(p => p.id == id)
}

}

})