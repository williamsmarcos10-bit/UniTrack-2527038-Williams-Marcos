"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstudianteService = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const linked_list_1 = require("./structures/linked-list");
const doubly_linked_list_1 = require("./structures/doubly-linked-list");
class EstudianteService {
    fileDir = path.join(__dirname, '../../data');
    filePath = path.join(this.fileDir, 'estudiantes.json');
    estudiantesList = new linked_list_1.LinkedList();
    constructor() {
        this.ensureDirectoryAndFile();
        this.loadFromFile();
    }
    ensureDirectoryAndFile() {
        if (!fs.existsSync(this.fileDir)) {
            fs.mkdirSync(this.fileDir, { recursive: true });
        }
        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf8');
        }
    }
    loadFromFile() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            const list = JSON.parse(data);
            this.estudiantesList = new linked_list_1.LinkedList();
            for (const est of list) {
                this.estudiantesList.insertAtEnd(est);
            }
        }
        catch (error) {
            console.error('Error loading estudiantes from file:', error);
        }
    }
    saveToFile() {
        try {
            const arr = this.estudiantesList.toArray();
            fs.writeFileSync(this.filePath, JSON.stringify(arr, null, 2), 'utf8');
        }
        catch (error) {
            console.error('Error saving estudiantes to file:', error);
        }
    }
    getAllEstudiantes() {
        return this.estudiantesList.toArray();
    }
    getEstudianteByCarnet(carnet) {
        return this.estudiantesList.findByProperty('carnet', carnet);
    }
    insertEstudiante(estudiante, position = 'end', index) {
        if (this.getEstudianteByCarnet(estudiante.carnet)) {
            throw new Error(`Estudiante con carnet ${estudiante.carnet} ya existe.`);
        }
        if (!estudiante.historial) {
            estudiante.historial = [];
        }
        if (position === 'start') {
            this.estudiantesList.insertAtStart(estudiante);
        }
        else if (position === 'index' && index !== undefined) {
            this.estudiantesList.insertAt(index, estudiante);
        }
        else {
            this.estudiantesList.insertAtEnd(estudiante);
        }
        this.saveToFile();
    }
    updateEstudiante(carnet, updatedData) {
        const est = this.getEstudianteByCarnet(carnet);
        if (!est) {
            throw new Error(`Estudiante con carnet ${carnet} no encontrado.`);
        }
        Object.assign(est, updatedData);
        this.saveToFile();
        return est;
    }
    deleteEstudiante(carnet) {
        const removed = this.estudiantesList.removeByProperty('carnet', carnet);
        if (removed) {
            this.saveToFile();
        }
        return removed;
    }
    reverseEstudiantes() {
        this.estudiantesList.reverse();
        this.saveToFile();
        return this.estudiantesList.toArray();
    }
    getHistorial(carnet) {
        const est = this.getEstudianteByCarnet(carnet);
        if (!est) {
            throw new Error(`Estudiante con carnet ${carnet} no encontrado.`);
        }
        return est.historial || [];
    }
    addInscripcion(carnet, inscripcion, position = 'end') {
        const est = this.getEstudianteByCarnet(carnet);
        if (!est) {
            throw new Error(`Estudiante con carnet ${carnet} no encontrado.`);
        }
        const dll = new doubly_linked_list_1.DoublyLinkedList();
        const history = est.historial || [];
        for (const ins of history) {
            dll.insertAtEnd(ins);
        }
        if (position === 'start') {
            dll.insertAtStart(inscripcion);
        }
        else {
            dll.insertAtEnd(inscripcion);
        }
        est.historial = dll.toArray();
        this.saveToFile();
        return est.historial;
    }
    removeInscripcion(carnet, cursoCodigo) {
        const est = this.getEstudianteByCarnet(carnet);
        if (!est) {
            throw new Error(`Estudiante con carnet ${carnet} no encontrado.`);
        }
        const dll = new doubly_linked_list_1.DoublyLinkedList();
        const history = est.historial || [];
        for (const ins of history) {
            dll.insertAtEnd(ins);
        }
        const removed = dll.removeByProperty('cursoCodigo', cursoCodigo);
        if (!removed) {
            throw new Error(`Inscripción para el curso ${cursoCodigo} no encontrada.`);
        }
        est.historial = dll.toArray();
        this.saveToFile();
        return est.historial;
    }
    sortHistorial(carnet, sortBy) {
        const est = this.getEstudianteByCarnet(carnet);
        if (!est) {
            throw new Error(`Estudiante con carnet ${carnet} no encontrado.`);
        }
        const dll = new doubly_linked_list_1.DoublyLinkedList();
        const history = est.historial || [];
        for (const ins of history) {
            dll.insertAtEnd(ins);
        }
        if (sortBy === 'semestre') {
            dll.sort((a, b) => a.semestre.localeCompare(b.semestre));
        }
        else {
            dll.sort((a, b) => b.nota - a.nota);
        }
        est.historial = dll.toArray();
        this.saveToFile();
        return est.historial;
    }
}
exports.EstudianteService = EstudianteService;
