"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursoController = void 0;
const curso_service_1 = require("../services/curso.service");
const cursoService = new curso_service_1.CursoService();
class CursoController {
    static getTree(req, res) {
        try {
            const mode = req.query.mode;
            if (mode === 'bst' || mode === 'avl') {
                cursoService.setMode(mode);
            }
            const visual = cursoService.getTreeVisual();
            const stats = cursoService.getStats();
            res.status(200).json({ mode: cursoService.getMode(), stats, tree: visual });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static getTraverse(req, res) {
        try {
            const type = req.query.type;
            if (type !== 'inorder' && type !== 'preorder' && type !== 'postorder') {
                return res.status(400).json({ error: 'Tipo de recorrido inválido. Use inorder, preorder o postorder.' });
            }
            const list = cursoService.getTraverse(type);
            res.status(200).json(list);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static getByCodigo(req, res) {
        try {
            const codigo = parseInt(req.params.codigo, 10);
            if (isNaN(codigo)) {
                return res.status(400).json({ error: 'Código inválido.' });
            }
            const curso = cursoService.getCursoByCodigo(codigo);
            if (!curso) {
                return res.status(404).json({ error: 'Curso no encontrado.' });
            }
            res.status(200).json(curso);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static insert(req, res) {
        try {
            const { curso, mode } = req.body;
            if (mode === 'bst' || mode === 'avl') {
                cursoService.setMode(mode);
            }
            if (!curso || !curso.codigo || !curso.nombre) {
                return res.status(400).json({ error: 'Datos de curso incompletos.' });
            }
            curso.codigo = parseInt(curso.codigo, 10);
            curso.creditos = parseInt(curso.creditos, 10);
            curso.cupoMaximo = parseInt(curso.cupoMaximo, 10);
            curso.catedraticoCodigo = parseInt(curso.catedraticoCodigo, 10);
            if (isNaN(curso.codigo)) {
                return res.status(400).json({ error: 'Código de curso debe ser numérico.' });
            }
            cursoService.insertCurso(curso);
            res.status(201).json({
                message: 'Curso insertado correctamente.',
                curso,
                tree: cursoService.getTreeVisual(),
                stats: cursoService.getStats()
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static delete(req, res) {
        try {
            const codigo = parseInt(req.params.codigo, 10);
            const mode = req.query.mode;
            if (mode === 'bst' || mode === 'avl') {
                cursoService.setMode(mode);
            }
            if (isNaN(codigo)) {
                return res.status(400).json({ error: 'Código inválido.' });
            }
            cursoService.deleteCurso(codigo);
            res.status(200).json({
                message: 'Curso eliminado.',
                tree: cursoService.getTreeVisual(),
                stats: cursoService.getStats()
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.CursoController = CursoController;
