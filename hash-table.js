"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HashTable = exports.HashEntry = void 0;
const linked_list_1 = require("./linked-list");
class HashEntry {
    key;
    value;
    isDeleted = false; // For tombstone open addressing
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
}
exports.HashEntry = HashEntry;
class HashTable {
    size = 16;
    count = 0;
    collisions = 0;
    buckets = [];
    hashFunction = 'division';
    collisionResolution = 'chaining';
    constructor(initialSize = 16, hashFunc = 'division', collisionRes = 'chaining') {
        this.size = initialSize;
        this.hashFunction = hashFunc;
        this.collisionResolution = collisionRes;
        this.clearTable();
    }
    clearTable() {
        this.buckets = new Array(this.size);
        if (this.collisionResolution === 'chaining') {
            for (let i = 0; i < this.size; i++) {
                this.buckets[i] = new linked_list_1.LinkedList();
            }
        }
        else {
            for (let i = 0; i < this.size; i++) {
                this.buckets[i] = null;
            }
        }
        this.count = 0;
        this.collisions = 0;
    }
    hash(key) {
        if (this.hashFunction === 'division') {
            return key % this.size;
        }
        else {
            const A = (Math.sqrt(5) - 1) / 2;
            const val = key * A;
            const frac = val - Math.floor(val);
            return Math.floor(this.size * frac);
        }
    }
    setConfiguration(hashFunc, collisionRes) {
        const elements = this.getAllElements();
        this.hashFunction = hashFunc;
        this.collisionResolution = collisionRes;
        this.clearTable();
        for (const el of elements) {
            this.put(el.key, el.value);
        }
    }
    put(key, value) {
        if (this.getLoadFactor() >= 0.75) {
            this.resize(this.size * 2);
        }
        const h = this.hash(key);
        if (this.collisionResolution === 'chaining') {
            const list = this.buckets[h];
            let current = list.head;
            let exists = false;
            while (current) {
                if (current.data.key === key) {
                    current.data.value = value;
                    exists = true;
                    break;
                }
                current = current.next;
            }
            if (!exists) {
                if (list.size() > 0) {
                    this.collisions++;
                }
                list.insertAtEnd(new HashEntry(key, value));
                this.count++;
            }
        }
        else {
            let i = 0;
            let index = h;
            let inserted = false;
            let firstDeletedIndex = -1;
            while (i < this.size) {
                const entry = this.buckets[index];
                if (!entry) {
                    const targetIndex = firstDeletedIndex !== -1 ? firstDeletedIndex : index;
                    this.buckets[targetIndex] = new HashEntry(key, value);
                    this.count++;
                    inserted = true;
                    break;
                }
                else if (entry.isDeleted) {
                    if (firstDeletedIndex === -1) {
                        firstDeletedIndex = index;
                    }
                }
                else if (entry.key === key) {
                    entry.value = value;
                    inserted = true;
                    break;
                }
                else {
                    if (i === 0) {
                        this.collisions++;
                    }
                }
                index = (h + (++i)) % this.size;
            }
            if (!inserted && firstDeletedIndex !== -1) {
                this.buckets[firstDeletedIndex] = new HashEntry(key, value);
                this.count++;
            }
        }
    }
    get(key) {
        const h = this.hash(key);
        if (this.collisionResolution === 'chaining') {
            const list = this.buckets[h];
            let current = list.head;
            while (current) {
                if (current.data.key === key) {
                    return current.data.value;
                }
                current = current.next;
            }
        }
        else {
            let i = 0;
            let index = h;
            while (i < this.size) {
                const entry = this.buckets[index];
                if (!entry) {
                    return null;
                }
                if (!entry.isDeleted && entry.key === key) {
                    return entry.value;
                }
                index = (h + (++i)) % this.size;
            }
        }
        return null;
    }
    remove(key) {
        const h = this.hash(key);
        if (this.collisionResolution === 'chaining') {
            const list = this.buckets[h];
            let current = list.head;
            while (current) {
                if (current.data.key === key) {
                    list.removeByProperty('key', key);
                    this.count--;
                    return true;
                }
                current = current.next;
            }
        }
        else {
            let i = 0;
            let index = h;
            while (i < this.size) {
                const entry = this.buckets[index];
                if (!entry) {
                    return false;
                }
                if (!entry.isDeleted && entry.key === key) {
                    entry.isDeleted = true;
                    this.count--;
                    return true;
                }
                index = (h + (++i)) % this.size;
            }
        }
        return false;
    }
    getLoadFactor() {
        return this.count / this.size;
    }
    getStats() {
        return {
            tableSize: this.size,
            elementCount: this.count,
            loadFactor: this.getLoadFactor(),
            collisions: this.collisions,
            hashFunction: this.hashFunction,
            collisionResolution: this.collisionResolution
        };
    }
    resize(newSize) {
        const elements = this.getAllElements();
        this.size = newSize;
        this.clearTable();
        for (const el of elements) {
            this.put(el.key, el.value);
        }
    }
    getAllElements() {
        const list = [];
        if (this.collisionResolution === 'chaining') {
            for (let i = 0; i < this.size; i++) {
                const bucketList = this.buckets[i];
                let current = bucketList.head;
                while (current) {
                    list.push({ key: current.data.key, value: current.data.value });
                    current = current.next;
                }
            }
        }
        else {
            for (let i = 0; i < this.size; i++) {
                const entry = this.buckets[i];
                if (entry && !entry.isDeleted) {
                    list.push({ key: entry.key, value: entry.value });
                }
            }
        }
        return list;
    }
    toVisualFormat() {
        const bucketsRepresentation = [];
        if (this.collisionResolution === 'chaining') {
            for (let i = 0; i < this.size; i++) {
                const bucketList = this.buckets[i];
                const nodes = [];
                let current = bucketList.head;
                while (current) {
                    nodes.push({ key: current.data.key, value: current.data.value });
                    current = current.next;
                }
                bucketsRepresentation.push({
                    index: i,
                    type: 'chaining',
                    elements: nodes
                });
            }
        }
        else {
            for (let i = 0; i < this.size; i++) {
                const entry = this.buckets[i];
                bucketsRepresentation.push({
                    index: i,
                    type: 'open_addressing',
                    status: !entry ? 'empty' : entry.isDeleted ? 'deleted' : 'occupied',
                    key: entry && !entry.isDeleted ? entry.key : null,
                    value: entry && !entry.isDeleted ? entry.value : null
                });
            }
        }
        return {
            stats: this.getStats(),
            buckets: bucketsRepresentation
        };
    }
}
exports.HashTable = HashTable;
