"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoublyLinkedList = exports.DoublyLinkedListNode = void 0;
class DoublyLinkedListNode {
    data;
    next = null;
    prev = null;
    constructor(data) {
        this.data = data;
    }
}
exports.DoublyLinkedListNode = DoublyLinkedListNode;
class DoublyLinkedList {
    head = null;
    tail = null;
    _size = 0;
    size() {
        return this._size;
    }
    insertAtStart(data) {
        const node = new DoublyLinkedListNode(data);
        if (!this.head) {
            this.head = node;
            this.tail = node;
        }
        else {
            node.next = this.head;
            this.head.prev = node;
            this.head = node;
        }
        this._size++;
    }
    insertAtEnd(data) {
        const node = new DoublyLinkedListNode(data);
        if (!this.tail) {
            this.head = node;
            this.tail = node;
        }
        else {
            node.prev = this.tail;
            this.tail.next = node;
            this.tail = node;
        }
        this._size++;
    }
    removeByProperty(key, value) {
        let current = this.head;
        while (current) {
            if (current.data[key] === value) {
                if (current.prev) {
                    current.prev.next = current.next;
                }
                else {
                    this.head = current.next;
                }
                if (current.next) {
                    current.next.prev = current.prev;
                }
                else {
                    this.tail = current.prev;
                }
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
    findAllByProperty(key, value) {
        const results = [];
        let current = this.head;
        while (current) {
            if (current.data[key] === value) {
                results.push(current.data);
            }
            current = current.next;
        }
        return results;
    }
    sort(compareFn) {
        if (!this.head || !this.head.next)
            return;
        let current = this.head.next;
        while (current) {
            const nextNode = current.next;
            let insertPos = current.prev;
            while (insertPos && compareFn(insertPos.data, current.data) > 0) {
                insertPos = insertPos.prev;
            }
            if (insertPos === current.prev) {
                current = nextNode;
                continue;
            }
            // Detach current
            if (current.prev)
                current.prev.next = current.next;
            if (current.next)
                current.next.prev = current.prev;
            if (current === this.tail)
                this.tail = current.prev;
            // Reattach current after insertPos
            if (!insertPos) {
                current.next = this.head;
                current.prev = null;
                if (this.head)
                    this.head.prev = current;
                this.head = current;
            }
            else {
                current.next = insertPos.next;
                current.prev = insertPos;
                if (insertPos.next)
                    insertPos.next.prev = current;
                insertPos.next = current;
                if (insertPos === this.tail)
                    this.tail = current;
            }
            current = nextNode;
        }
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
    toArrayReverse() {
        const result = [];
        let current = this.tail;
        while (current) {
            result.push(current.data);
            current = current.prev;
        }
        return result;
    }
}
exports.DoublyLinkedList = DoublyLinkedList;
