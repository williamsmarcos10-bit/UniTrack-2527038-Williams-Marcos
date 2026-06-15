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
exports.CatedraticoService = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const hash_table_1 = require("./structures/hash-table");
class CatedraticoService {
    fileDir = path.join(__dirname, '../../data');
    filePath = path.join(this.fileDir, 'catedraticos.json');
    configFilePath = path.join(this.fileDir, 'hash_config.json');
    table;
    hashFunc = 'division';
    collisionRes = 'chaining';
    constructor() {
        this.ensureDirectoryAndFiles();
        this.loadConfig();
        this.table = new hash_table_1.HashTable(16, this.hashFunc, this.collisionRes);
        this.loadFromFile();
    }
    ensureDirectoryAndFiles() {
        if (!fs.existsSync(this.fileDir)) {
            fs.mkdirSync(this.fileDir, { recursive: true });
        }
        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf8');
        }
        if (!fs.existsSync(this.configFilePath)) {
            fs.writeFileSync(this.configFilePath, JSON.stringify({ hashFunction: 'division', collisionResolution: 'chaining' }, null, 2), 'utf8');
        }
    }
    loadConfig() {
        try {
            const data = fs.readFileSync(this.configFilePath, 'utf8');
            const config = JSON.parse(data);
            this.hashFunc = config.hashFunction || 'division';
            this.collisionRes = config.collisionResolution || 'chaining';
        }
        catch (error) {
            console.error('Error loading hash config:', error);
        }
    }
    saveConfig() {
        try {
            fs.writeFileSync(this.configFilePath, JSON.stringify({ hashFunction: this.hashFunc, collisionResolution: this.collisionRes }, null, 2), 'utf8');
        }
        catch (error) {
            console.error('Error saving hash config:', error);
        }
    }
    loadFromFile() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            const list = JSON.parse(data);
            for (const cat of list) {
                this.table.put(cat.codigo, cat);
            }
        }
        catch (error) {
            console.error('Error loading catedraticos from file:', error);
        }
    }
    saveToFile() {
        try {
            const visual = this.table.toVisualFormat();
            const list = [];
            for (const bucket of visual.buckets) {
                if (bucket.type === 'chaining') {
                    for (const el of bucket.elements) {
                        list.push(el.value);
                    }
                }
                else {
                    if (bucket.status === 'occupied') {
                        list.push(bucket.value);
                    }
                }
            }
            fs.writeFileSync(this.filePath, JSON.stringify(list, null, 2), 'utf8');
        }
        catch (error) {
            console.error('Error saving catedraticos to file:', error);
        }
    }
    configureTable(hashFunc, collisionRes) {
        this.hashFunc = hashFunc;
        this.collisionRes = collisionRes;
        this.table.setConfiguration(hashFunc, collisionRes);
        this.saveConfig();
        return this.table.getStats();
    }
    getTableRepresentation() {
        return this.table.toVisualFormat();
    }
    getCatedraticoByCodigo(codigo) {
        return this.table.get(codigo);
    }
    insertCatedratico(catedratico) {
        if (this.table.get(catedratico.codigo)) {
            throw new Error(`Catedrático con código ${catedratico.codigo} ya existe.`);
        }
        this.table.put(catedratico.codigo, catedratico);
        this.saveToFile();
    }
    deleteCatedratico(codigo) {
        const deleted = this.table.remove(codigo);
        if (deleted) {
            this.saveToFile();
        }
        return deleted;
    }
}
exports.CatedraticoService = CatedraticoService;
