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
exports.CursoService = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const avl_tree_1 = require("./structures/avl-tree");
class CursoService {
    fileDir = path.join(__dirname, '../../data');
    filePath = path.join(this.fileDir, 'cursos.json');
    activeMode = 'avl';
    tree = new avl_tree_1.AvlTree();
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
            this.tree = new avl_tree_1.AvlTree();
            for (const cur of list) {
                this.tree.insert(cur.codigo, cur, this.activeMode);
            }
        }
        catch (error) {
            console.error('Error loading cursos from file:', error);
        }
    }
    saveToFile() {
        try {
            const arr = this.tree.inOrder().map(item => item.value);
            fs.writeFileSync(this.filePath, JSON.stringify(arr, null, 2), 'utf8');
        }
        catch (error) {
            console.error('Error saving cursos to file:', error);
        }
    }
    setMode(mode) {
        if (this.activeMode !== mode) {
            this.activeMode = mode;
            this.loadFromFile();
        }
    }
    getMode() {
        return this.activeMode;
    }
    getTreeVisual() {
        return this.tree.toVisualFormat();
    }
    getTraverse(type) {
        let result = [];
        if (type === 'preorder') {
            result = this.tree.preOrder();
        }
        else if (type === 'postorder') {
            result = this.tree.postOrder();
        }
        else {
            result = this.tree.inOrder();
        }
        return result.map(item => item.value);
    }
    getCursoByCodigo(codigo) {
        return this.tree.search(codigo);
    }
    insertCurso(curso) {
        if (this.tree.search(curso.codigo)) {
            throw new Error(`Curso con código ${curso.codigo} ya existe.`);
        }
        this.tree.insert(curso.codigo, curso, this.activeMode);
        this.saveToFile();
    }
    deleteCurso(codigo) {
        if (!this.tree.search(codigo)) {
            throw new Error(`Curso con código ${codigo} no encontrado.`);
        }
        this.tree.delete(codigo, this.activeMode);
        this.saveToFile();
    }
    getStats() {
        const minNode = this.tree.findMin();
        const maxNode = this.tree.findMax();
        return {
            min: minNode ? minNode.key : null,
            max: maxNode ? maxNode.key : null,
            height: this.tree.getHeight(this.tree.root),
            balanceFactor: this.tree.getBalanceFactor(this.tree.root)
        };
    }
}
exports.CursoService = CursoService;
