const express = require('express');
const ProductoController = require('../controllers/ProductoController');

class ProductoRoutes {
    constructor() {
        this.router = express.Router();
        this.productoController = new ProductoController();
        this.configurarRutas();
    }

    configurarRutas() {
        this.router.get('/', 
            this.productoController.obtenerTodos.bind(this.productoController)
        );
        
        this.router.get('/:id', 
            this.productoController.obtenerPorId.bind(this.productoController)
        );
        
        this.router.post('/', 
            this.productoController.crear.bind(this.productoController)
        );
        
        this.router.put('/:id', 
            this.productoController.actualizar.bind(this.productoController)
        );
        
        this.router.delete('/:id', 
            this.productoController.eliminar.bind(this.productoController)
        );
    }

    getRouter() {
        return this.router;
    }
}

module.exports = ProductoRoutes;