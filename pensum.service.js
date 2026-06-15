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
exports.PensumService = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const graph_1 = require("./structures/graph");
class PensumService {
    fileDir = path.join(__dirname, '../../data');
    filePath = path.join(this.fileDir, 'pensum.json');
    graph = new graph_1.Graph();
    constructor() {
        this.ensureDirectoryAndFile();
        this.loadFromFile();
    }
    ensureDirectoryAndFile() {
        if (!fs.existsSync(this.fileDir)) {
            fs.mkdirSync(this.fileDir, { recursive: true });
        }
        if (!fs.existsSync(this.filePath)) {
            const defaultData = {
                vertices: [
                    { id: '101', name: 'Introducción a la Programación' },
                    { id: '102', name: 'Álgebra Lineal' },
                    { id: '201', name: 'Programación Orientada a Objetos' },
                    { id: '202', name: 'Estructuras de Datos' }
                ],
                edges: [
                    { from: '101', to: '201' },
                    { from: '201', to: '202' }
                ]
            };
            fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2), 'utf8');
        }
    }
    loadFromFile() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            const parsed = JSON.parse(data);
            this.graph = new graph_1.Graph();
            const vertices = parsed.vertices || [];
            for (const v of vertices) {
                this.graph.addVertex(v.id, v.name);
            }
            const edges = parsed.edges || [];
            for (const e of edges) {
                this.graph.addEdge(e.from, e.to);
            }
        }
        catch (error) {
            console.error('Error loading pensum from file:', error);
        }
    }
    saveToFile() {
        try {
            const vertices = [];
            const edges = [];
            for (const [id, vertex] of this.graph.vertices.entries()) {
                vertices.push({ id, name: vertex.data });
                const targets = this.graph.adjList.get(id) || [];
                for (const t of targets) {
                    edges.push({ from: id, to: t });
                }
            }
            fs.writeFileSync(this.filePath, JSON.stringify({ vertices, edges }, null, 2), 'utf8');
        }
        catch (error) {
            console.error('Error saving pensum to file:', error);
        }
    }
    getGraphVisual() {
        return this.graph.toVisualFormat();
    }
    addVertex(id, name) {
        if (this.graph.vertices.has(id)) {
            throw new Error(`Curso con ID ${id} ya existe en el pensum.`);
        }
        this.graph.addVertex(id, name);
        this.saveToFile();
    }
    removeVertex(id) {
        if (!this.graph.vertices.has(id)) {
            throw new Error(`Curso con ID ${id} no existe en el pensum.`);
        }
        this.graph.removeVertex(id);
        this.saveToFile();
    }
    addEdge(fromId, toId) {
        if (!this.graph.vertices.has(fromId) || !this.graph.vertices.has(toId)) {
            throw new Error(`Uno o ambos cursos no existen.`);
        }
        this.graph.addEdge(fromId, toId);
        this.saveToFile();
    }
    removeEdge(fromId, toId) {
        this.graph.removeEdge(fromId, toId);
        this.saveToFile();
    }
    bfsTraversal(startId) {
        return this.graph.bfs(startId);
    }
    dfsTraversal(startId) {
        return this.graph.dfs(startId);
    }
    hasCycles() {
        return this.graph.detectCycles();
    }
    getTopologicalSort() {
        return this.graph.topologicalSort();
    }
    getShortestPath(startId, endId) {
        return this.graph.shortestPath(startId, endId);
    }
    getPrerequisites(id) {
        if (!this.graph.vertices.has(id)) {
            throw new Error(`Curso con ID ${id} no existe.`);
        }
        return this.graph.getPrerequisitesDirectAndIndirect(id);
    }
}
exports.PensumService = PensumService;
