"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstudianteController = void 0;
const estudiante_service_1 = require("../services/estudiante.service");
const estudianteService = new estudiante_service_1.EstudianteService();
class EstudianteController {
    static getAll(req, res) {
        try {
            const students = estudianteService.getAllEstudiantes();
            res.status(200).json(students);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static getByCarnet(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            if (isNaN(carnet)) {
                return res.status(400).json({ error: 'Carnet inválido.' });
            }
            const student = estudianteService.getEstudianteByCarnet(carnet);
            if (!student) {
                return res.status(404).json({ error: 'Estudiante no encontrado.' });
            }
            res.status(200).json(student);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static insert(req, res) {
        try {
            const { estudiante, position, index } = req.body;
            if (!estudiante || !estudiante.carnet || !estudiante.nombre) {
                return res.status(400).json({ error: 'Datos de estudiante incompletos.' });
            }
            estudiante.carnet = parseInt(estudiante.carnet, 10);
            if (isNaN(estudiante.carnet)) {
                return res.status(400).json({ error: 'Carnet debe ser numérico.' });
            }
            estudianteService.insertEstudiante(estudiante, position, index !== undefined ? parseInt(index, 10) : undefined);
            res.status(201).json({ message: 'Estudiante insertado correctamente.', estudiante });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static update(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            if (isNaN(carnet)) {
                return res.status(400).json({ error: 'Carnet inválido.' });
            }
            const updated = estudianteService.updateEstudiante(carnet, req.body);
            res.status(200).json({ message: 'Estudiante actualizado.', estudiante: updated });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static delete(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            if (isNaN(carnet)) {
                return res.status(400).json({ error: 'Carnet inválido.' });
            }
            const success = estudianteService.deleteEstudiante(carnet);
            if (!success) {
                return res.status(404).json({ error: 'Estudiante no encontrado.' });
            }
            res.status(200).json({ message: 'Estudiante eliminado.' });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static reverse(req, res) {
        try {
            const students = estudianteService.reverseEstudiantes();
            res.status(200).json({ message: 'Lista invertida.', estudiantes: students });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static getHistorial(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            if (isNaN(carnet)) {
                return res.status(400).json({ error: 'Carnet inválido.' });
            }
            const history = estudianteService.getHistorial(carnet);
            res.status(200).json(history);
        }
        catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
    static addInscripcion(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            const { inscripcion, position } = req.body;
            if (isNaN(carnet) || !inscripcion || !inscripcion.cursoCodigo || !inscripcion.cursoNombre) {
                return res.status(400).json({ error: 'Datos de inscripción inválidos.' });
            }
            inscripcion.nota = parseFloat(inscripcion.nota);
            if (isNaN(inscripcion.nota)) {
                inscripcion.nota = 0;
            }
            const history = estudianteService.addInscripcion(carnet, inscripcion, position);
            res.status(201).json({ message: 'Inscripción añadida.', historial: history });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static removeInscripcion(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            const cursoCodigo = req.params.curso;
            if (isNaN(carnet) || !cursoCodigo) {
                return res.status(400).json({ error: 'Datos inválidos.' });
            }
            const history = estudianteService.removeInscripcion(carnet, cursoCodigo);
            res.status(200).json({ message: 'Inscripción eliminada.', historial: history });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static sortHistorial(req, res) {
        try {
            const carnet = parseInt(req.params.carnet, 10);
            const sortBy = req.query.by;
            if (isNaN(carnet) || (sortBy !== 'semestre' && sortBy !== 'nota')) {
                return res.status(400).json({ error: 'Parámetros inválidos. Use ?by=semestre o ?by=nota' });
            }
            const history = estudianteService.sortHistorial(carnet, sortBy);
            res.status(200).json({ message: 'Historial ordenado.', historial: history });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.EstudianteController = EstudianteController;
