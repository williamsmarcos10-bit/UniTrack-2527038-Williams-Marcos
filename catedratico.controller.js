"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatedraticoController = void 0;
const catedratico_service_1 = require("../services/catedratico.service");
const catedraticoService = new catedratico_service_1.CatedraticoService();
class CatedraticoController {
    static getTable(req, res) {
        try {
            const representation = catedraticoService.getTableRepresentation();
            res.status(200).json(representation);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static configure(req, res) {
        try {
            const { hashFunction, collisionResolution } = req.body;
            if ((hashFunction !== 'division' && hashFunction !== 'multiplication') ||
                (collisionResolution !== 'chaining' && collisionResolution !== 'linear_probing')) {
                return res.status(400).json({ error: 'Configuración de tabla hash inválida.' });
            }
            const stats = catedraticoService.configureTable(hashFunction, collisionResolution);
            res.status(200).json({
                message: 'Tabla hash reconfigurada y rehasheada.',
                stats,
                table: catedraticoService.getTableRepresentation()
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static getByCodigo(req, res) {
        try {
            const codigo = parseInt(req.params.codigo, 10);
            if (isNaN(codigo)) {
                return res.status(400).json({ error: 'Código inválido.' });
            }
            const catedratico = catedraticoService.getCatedraticoByCodigo(codigo);
            if (!catedratico) {
                return res.status(404).json({ error: 'Catedrático no encontrado.' });
            }
            res.status(200).json(catedratico);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static insert(req, res) {
        try {
            const { catedratico } = req.body;
            if (!catedratico || !catedratico.codigo || !catedratico.nombre) {
                return res.status(400).json({ error: 'Datos de catedrático incompletos.' });
            }
            catedratico.codigo = parseInt(catedratico.codigo, 10);
            if (isNaN(catedratico.codigo)) {
                return res.status(400).json({ error: 'Código de catedrático debe ser numérico.' });
            }
            catedraticoService.insertCatedratico(catedratico);
            res.status(201).json({
                message: 'Catedrático insertado correctamente.',
                catedratico,
                table: catedraticoService.getTableRepresentation()
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static delete(req, res) {
        try {
            const codigo = parseInt(req.params.codigo, 10);
            if (isNaN(codigo)) {
                return res.status(400).json({ error: 'Código inválido.' });
            }
            const success = catedraticoService.deleteCatedratico(codigo);
            if (!success) {
                return res.status(404).json({ error: 'Catedrático no encontrado.' });
            }
            res.status(200).json({
                message: 'Catedrático eliminado.',
                table: catedraticoService.getTableRepresentation()
            });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
exports.CatedraticoController = CatedraticoController;
