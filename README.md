# UniTrack - Plataforma de Gestión Académica Universitaria

UniTrack es una plataforma web modular de gestión universitaria diseñada para demostrar la aplicación y funcionamiento práctico de las principales estructuras de datos en memoria. La aplicación consta de un backend desarrollado en **Node.js (Express) con TypeScript** y un frontend construido en **Angular 17**.

---

## 🛠️ Estructuras de Datos Implementadas Manualmente

De acuerdo con las restricciones del proyecto, todas las estructuras se implementaron manualmente desde cero en la capa de servicios sin utilizar dependencias externas:

1. **Lista Enlazada Simple (`LinkedList<T>`)**: Utilizada en la gestión de estudiantes (`carnet`, `nombre`, etc.). Incluye operaciones de inserción (inicio, final, posición), búsqueda lineal, eliminación e inversión in-place.
2. **Lista Doblemente Enlazada (`DoublyLinkedList<T>`)**: Empleada en el historial de inscripciones por estudiante. Admite navegación bidireccional, adiciones/retiros, y un algoritmo de ordenación por inserción in-place (ordenación por semestre o por calificación).
3. **Árbol AVL & BST (`AvlTree<T>`)**: Administra el catálogo de cursos. Soporta inserciones, eliminaciones, búsquedas logarítmicas, factor de balanceo por nodo, rotaciones de balanceo automáticas (LL, RR, LR, RL) y recorridos en InOrden, PreOrden y PostOrden.
4. **Tabla Hash (`HashTable<V>`)**: Mapea el directorio de catedráticos. Diseñada con selección dinámica de funciones hash (División y Multiplicación), resoluciones de colisiones por Encadenamiento (Linked Lists) y Probing Lineal (Direccionamiento Abierto con Tombstones), redimensionamiento (Rehashing) automático al superar el factor de carga de 0.75 y cómputo de estadísticas.
5. **Grafo Dirigido (`Graph<T>`)**: Modela el mapa de prerrequisitos del pensum académico. Implementa adición/remoción de aristas (relación de prerrequisito) y vértices (cursos), recorridos BFS y DFS, detección recursiva de ciclos (dependencias circulares), ordenación topológica y cálculo del camino más corto (BFS).

---

## 🏗️ Arquitectura del Proyecto

El proyecto está organizado como un monorepositorio con dos carpetas independientes:

```
unitrack/
├── backend/       --> Servidor Node.js + Express (API REST)
│   ├── src/       --> Código fuente de controladores, rutas y estructuras
│   └── data/      --> Persistencia de datos en archivos JSON locales
├── frontend/      --> Cliente Angular 17
│   └── src/       --> Componentes visuales y renderizado SVG personalizado
└── verify_api.js  --> Script de prueba de la API REST
```

---

## 🚀 Instrucciones de Instalación y Ejecución

Sigue estos pasos en tu computadora para inicializar y ejecutar ambos servicios locales:

### Paso 1: Configurar el Workspace
1. Abre la carpeta del proyecto en tu IDE (ej. VS Code):
   `C:\Users\Willy\.gemini\antigravity\scratch\unitrack`
2. **Importante**: Asegúrate de tener Node.js (v18 o superior) instalado en tu sistema.

---

### Paso 2: Ejecutar el Servidor Backend (API)
1. Abre una terminal y navega al directorio del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias del servidor:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. El backend estará disponible en: [http://localhost:3000](http://localhost:3000)

---

### Paso 3: Probar y Verificar la API (Opcional)
Para validar que los algoritmos y la base de datos local en memoria funcionan correctamente antes de levantar Angular:
1. Abre una nueva terminal en la raíz del proyecto (`unitrack/`).
2. Ejecuta el script de integración:
   ```bash
   node verify_api.js
   ```
   *El script registrará y borrará elementos de prueba a través de los endpoints de la API, reportando el éxito en consola.*

---

### Paso 4: Ejecutar el Cliente Frontend (Angular)
1. Abre una terminal y navega al directorio del frontend:
   ```bash
   cd ../frontend
   ```
2. Instala los módulos del cliente:
   ```bash
   npm install
   ```
3. Inicia el servidor local de Angular:
   ```bash
   npm start
   ```
4. Abre tu navegador en la dirección local del cliente: [http://localhost:4200](http://localhost:4200)

---

## 📊 Endpoints Clave de la API REST

* **Estudiantes**:
  * `GET /api/estudiantes` - Obtiene la lista enlazada de estudiantes.
  * `POST /api/estudiantes` - Inserta un estudiante (`position: 'start' | 'end' | 'index'`).
  * `POST /api/estudiantes/reverse` - Invierte la lista in-place.
* **Historial**:
  * `GET /api/estudiantes/:carnet/historial` - Carga el historial académico (lista doble).
  * `GET /api/estudiantes/:carnet/historial/sort?by=semestre|nota` - Ordena el historial.
* **Cursos (Árboles)**:
  * `GET /api/cursos?mode=bst|avl` - Estructura visual del árbol.
  * `GET /api/cursos/traverse?type=inorder|preorder|postorder` - Recorridos.
* **Catedráticos (Hash)**:
  * `GET /api/catedraticos` - Muestra buckets y colisiones de la tabla.
  * `POST /api/catedraticos/configure` - Cambia la función hash y direccionamiento.
* **Pensum (Grafos)**:
  * `GET /api/pensum/topological` - Plan de estudios recomendado.
  * `GET /api/pensum/path?from=A&to=B` - Ruta de prerrequisitos más corta.
  * `GET /api/pensum/bfs/:id` / `GET /api/pensum/dfs/:id` - Recorridos del grafo.
