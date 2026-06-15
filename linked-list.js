"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkedList = exports.LinkedListNode = void 0;
class LinkedListNode {
    data;
    next = null;
    constructor(data) {
        this.data = data;
    }
}
exports.LinkedListNode = LinkedListNode;
class LinkedList {
    head = null;
    _size = 0;
    size() {
        return this._size;
    }
    insertAtStart(data) {
        const node = new LinkedListNode(data);
        node.next = this.head;
        this.head = node;
        this._size++;
    }
    insertAtEnd(data) {
        const node = new LinkedListNode(data);
        if (!this.head) {
            this.head = node;
        }
        else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = node;
        }
        this._size++;
    }
    insertAt(index, data) {
        if (index < 0 || index > this._size) {
            throw new Error("Index out of bounds");
        }
        if (index === 0) {
            this.insertAtStart(data);
            return;
        }
        const node = new LinkedListNode(data);
        let current = this.head;
        let prev = null;
        let i = 0;
        while (current && i < index) {
            prev = current;
            current = current.next;
            i++;
        }
        if (prev) {
            node.next = current;
            prev.next = node;
            this._size++;
        }
    }
    removeByProperty(key, value) {
        if (!this.head)
            return false;
        if (this.head.data[key] === value) {
            this.head = this.head.next;
            this._size--;
            return true;
        }
        let current = this.head;
        while (current.next) {
            if (current.next.data[key] === value) {
                current.next = current.next.next;
                this._size--;
                return true;
            }
            current = current.next;
        }
        return false;
    }
    findByProperty(key, value) {
        let current = this.head;
        while (current) {
            if (current.data[key] === value) {
                return current.data;
            }
            current = current.next;
        }
        return null;
    }
    reverse() {
        let prev = null;
        let current = this.head;
        let next = null;
        while (current) {
            next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
    }
    toArray() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }
}
exports.LinkedList = LinkedList;
