"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PensumController = void 0;
const pensum_service_1 = require("../services/pensum.service");
const pensumService = new pensum_service_1.PensumService();
class PensumController {
    static getGraph(req, res) {
        try {
            const visual = pensumService.getGraphVisual();
            const hasCycles = pensumService.hasCycles();
            res.status(200).json({ hasCycles, graph: visual });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static addVertex(req, res) {
        try {
            const { id, name } = req.body;
            if (!id || !name) {
                return res.status(400).json({ error: 'Faltan ID o Nombre del curso.' });
            }
            pensumService.addVertex(id, name);
            res.status(201).json({ message: 'Curso agregado al pensum.', graph: pensumService.getGraphVisual() });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static removeVertex(req, res) {
        try {
            const id = req.params.id;
            if (!id) {
                return res.status(400).json({ error: 'Falta el ID del curso.' });
            }
            pensumService.removeVertex(id);
            res.status(200).json({ message: 'Curso eliminado del pensum.', graph: pensumService.getGraphVisual() });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static addEdge(req, res) {
        try {
            const { from, to } = req.body;
            if (!from || !to) {
                return res.status(400).json({ error: 'Faltan los IDs del curso origen y destino.' });
            }
            pensumService.addEdge(from, to);
            res.status(201).json({
                message: 'Relación de prerrequisito agregada.',
                hasCycles: pensumService.hasCycles(),
                graph: pensumService.getGraphVisual()
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static removeEdge(req, res) {
        try {
            const { from, to } = req.body;
            if (!from || !to) {
                return res.status(400).json({ error: 'Faltan los IDs del curso origen y destino.' });
            }
            pensumService.removeEdge(from, to);
            res.status(200).json({
                message: 'Relación de prerrequisito eliminada.',
                hasCycles: pensumService.hasCycles(),
                graph: pensumService.getGraphVisual()
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static bfs(req, res) {
        try {
            const startId = req.params.id;
            if (!startId) {
                return res.status(400).json({ error: 'Falta el ID del curso inicial.' });
            }
            const traversal = pensumService.bfsTraversal(startId);
            res.status(200).json(traversal);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static dfs(req, res) {
        try {
            const startId = req.params.id;
            if (!startId) {
                return res.status(400).json({ error: 'Falta el ID del curso inicial.' });
            }
            const traversal = pensumService.dfsTraversal(startId);
            res.status(200).json(traversal);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static detectCycles(req, res) {
        try {
            const hasCycles = pensumService.hasCycles();
            res.status(200).json({ hasCycles });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static topologicalSort(req, res) {
        try {
            const order = pensumService.getTopologicalSort();
            res.status(200).json(order);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static shortestPath(req, res) {
        try {
            const { from, to } = req.query;
            if (!from || !to) {
                return res.status(400).json({ error: 'Se requiere parámetro "from" y "to".' });
            }
            const path = pensumService.getShortestPath(from, to);
            if (!path) {
                return res.status(404).json({ error: 'No existe un camino entre los cursos.' });
            }
            res.status(200).json(path);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static getPrerequisites(req, res) {
        try {
            const id = req.params.id;
            if (!id) {
                return res.status(400).json({ error: 'Falta el ID del curso.' });
            }
            const prereqs = pensumService.getPrerequisites(id);
            res.status(200).json(prereqs);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.PensumController = PensumController;
