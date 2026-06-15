"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Graph = exports.GraphVertex = void 0;
class GraphVertex {
    id;
    data;
    constructor(id, data) {
        this.id = id;
        this.data = data;
    }
}
exports.GraphVertex = GraphVertex;
class Graph {
    vertices = new Map();
    adjList = new Map();
    addVertex(id, data) {
        if (!this.vertices.has(id)) {
            this.vertices.set(id, new GraphVertex(id, data));
            this.adjList.set(id, []);
        }
    }
    removeVertex(id) {
        if (this.vertices.has(id)) {
            this.vertices.delete(id);
            this.adjList.delete(id);
            for (const [vId, edges] of this.adjList.entries()) {
                this.adjList.set(vId, edges.filter(targetId => targetId !== id));
            }
        }
    }
    addEdge(fromId, toId) {
        if (this.vertices.has(fromId) && this.vertices.has(toId)) {
            const edges = this.adjList.get(fromId) || [];
            if (!edges.includes(toId)) {
                edges.push(toId);
                this.adjList.set(fromId, edges);
            }
        }
    }
    removeEdge(fromId, toId) {
        if (this.adjList.has(fromId)) {
            const edges = this.adjList.get(fromId) || [];
            this.adjList.set(fromId, edges.filter(targetId => targetId !== toId));
        }
    }
    bfs(startId) {
        const visited = new Set();
        const queue = [];
        const result = [];
        if (!this.vertices.has(startId))
            return result;
        visited.add(startId);
        queue.push(startId);
        while (queue.length > 0) {
            const current = queue.shift();
            result.push(current);
            const neighbors = this.adjList.get(current) || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        return result;
    }
    dfs(startId) {
        const visited = new Set();
        const result = [];
        if (!this.vertices.has(startId))
            return result;
        this._dfsHelper(startId, visited, result);
        return result;
    }
    _dfsHelper(vId, visited, result) {
        visited.add(vId);
        result.push(vId);
        const neighbors = this.adjList.get(vId) || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                this._dfsHelper(neighbor, visited, result);
            }
        }
    }
    detectCycles() {
        const visited = new Set();
        const recStack = new Set();
        for (const vId of this.vertices.keys()) {
            if (this._detectCycleHelper(vId, visited, recStack)) {
                return true;
            }
        }
        return false;
    }
    _detectCycleHelper(vId, visited, recStack) {
        if (recStack.has(vId))
            return true;
        if (visited.has(vId))
            return false;
        visited.add(vId);
        recStack.add(vId);
        const neighbors = this.adjList.get(vId) || [];
        for (const neighbor of neighbors) {
            if (this._detectCycleHelper(neighbor, visited, recStack)) {
                return true;
            }
        }
        recStack.delete(vId);
        return false;
    }
    topologicalSort() {
        if (this.detectCycles()) {
            throw new Error("Cycle detected! Cannot perform topological sort on a graph containing cycles.");
        }
        const visited = new Set();
        const stack = [];
        for (const vId of this.vertices.keys()) {
            if (!visited.has(vId)) {
                this._topologicalSortHelper(vId, visited, stack);
            }
        }
        return stack.reverse();
    }
    _topologicalSortHelper(vId, visited, stack) {
        visited.add(vId);
        const neighbors = this.adjList.get(vId) || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                this._topologicalSortHelper(neighbor, visited, stack);
            }
        }
        stack.push(vId);
    }
    shortestPath(startId, endId) {
        if (!this.vertices.has(startId) || !this.vertices.has(endId))
            return null;
        if (startId === endId)
            return [startId];
        const visited = new Set();
        const queue = [];
        const parent = new Map();
        visited.add(startId);
        queue.push(startId);
        let found = false;
        while (queue.length > 0) {
            const current = queue.shift();
            if (current === endId) {
                found = true;
                break;
            }
            const neighbors = this.adjList.get(current) || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    parent.set(neighbor, current);
                    queue.push(neighbor);
                }
            }
        }
        if (!found)
            return null;
        const path = [];
        let curr = endId;
        while (curr) {
            path.push(curr);
            curr = parent.get(curr);
        }
        return path.reverse();
    }
    getPrerequisitesDirectAndIndirect(courseId) {
        const direct = [];
        for (const [vId, edges] of this.adjList.entries()) {
            if (edges.includes(courseId)) {
                direct.push(vId);
            }
        }
        const allPrereqs = new Set();
        const queue = [...direct];
        while (queue.length > 0) {
            const current = queue.shift();
            if (!allPrereqs.has(current)) {
                allPrereqs.add(current);
                for (const [vId, edges] of this.adjList.entries()) {
                    if (edges.includes(current)) {
                        queue.push(vId);
                    }
                }
            }
        }
        const indirect = Array.from(allPrereqs).filter(id => !direct.includes(id));
        return {
            direct,
            indirect
        };
    }
    toVisualFormat() {
        const nodes = [];
        const edges = [];
        for (const [vId, vertex] of this.vertices.entries()) {
            nodes.push({
                id: vId,
                label: vertex.data
            });
            const targets = this.adjList.get(vId) || [];
            for (const targetId of targets) {
                edges.push({
                    from: vId,
                    to: targetId
                });
            }
        }
        return {
            nodes,
            edges
        };
    }
}
exports.Graph = Graph;
