"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const estudiante_routes_1 = __importDefault(require("./routes/estudiante.routes"));
const curso_routes_1 = __importDefault(require("./routes/curso.routes"));
const catedratico_routes_1 = __importDefault(require("./routes/catedratico.routes"));
const pensum_routes_1 = __importDefault(require("./routes/pensum.routes"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use('/api/estudiantes', estudiante_routes_1.default);
app.use('/api/cursos', curso_routes_1.default);
app.use('/api/catedraticos', catedratico_routes_1.default);
app.use('/api/pensum', pensum_routes_1.default);
app.get('/api', (req, res) => {
    res.status(200).json({
        message: 'Welcome to UniTrack API',
        version: '1.0.0',
        endpoints: {
            estudiantes: '/api/estudiantes',
            cursos: '/api/cursos',
            catedraticos: '/api/catedraticos',
            pensum: '/api/pensum'
        }
    });
});
app.listen(PORT, () => {
    console.log(`[UniTrack] Backend server running on http://localhost:${PORT}`);
});
