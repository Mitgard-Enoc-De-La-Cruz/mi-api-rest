const express = require('express');
const cors = require('cors');
const ProductoRoutes = require('./routes/productoRoutes');

class App {
    constructor() {
        this.app = express();
        this.configurarMiddlewares();
        this.configurarRutas();
    }

    configurarMiddlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        
        this.app.use((req, res, next) => {
            console.log(`${req.method} ${req.path}`);
            next();
        });
    }

    configurarRutas() {
        this.app.get('/', (req, res) => {
            res.json({
                mensaje: '¡Bienvenido a la API REST de Productos!',
                version: '1.0.0',
                endpoints: {
                    productos: '/api/productos'
                }
            });
        });

        const productoRoutes = new ProductoRoutes();
        this.app.use('/api/productos', productoRoutes.getRouter());

        this.app.use((req, res) => {
            res.status(404).json({
                success: false,
                mensaje: 'Ruta no encontrada'
            });
        });
    }

    getApp() {
        return this.app;
    }
}

module.exports = App;