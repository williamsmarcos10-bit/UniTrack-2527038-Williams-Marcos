"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AvlTree = exports.TreeNode = void 0;
class TreeNode {
    key;
    value;
    left = null;
    right = null;
    height = 1;
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
}
exports.TreeNode = TreeNode;
class AvlTree {
    root = null;
    getHeight(node) {
        return node ? node.height : 0;
    }
    getBalanceFactor(node) {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }
    updateHeight(node) {
        node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }
    rotateRight(y) {
        const x = y.left;
        const T2 = x.right;
        x.right = y;
        y.left = T2;
        this.updateHeight(y);
        this.updateHeight(x);
        return x;
    }
    rotateLeft(x) {
        const y = x.right;
        const T2 = y.left;
        y.left = x;
        x.right = T2;
        this.updateHeight(x);
        this.updateHeight(y);
        return y;
    }
    insert(key, value, mode = 'avl') {
        this.root = this._insert(this.root, key, value, mode);
    }
    _insert(node, key, value, mode) {
        if (!node) {
            return new TreeNode(key, value);
        }
        if (key < node.key) {
            node.left = this._insert(node.left, key, value, mode);
        }
        else if (key > node.key) {
            node.right = this._insert(node.right, key, value, mode);
        }
        else {
            node.value = value;
            return node;
        }
        this.updateHeight(node);
        if (mode === 'bst') {
            return node;
        }
        const balance = this.getBalanceFactor(node);
        // LL
        if (balance > 1 && key < node.left.key) {
            return this.rotateRight(node);
        }
        // RR
        if (balance < -1 && key > node.right.key) {
            return this.rotateLeft(node);
        }
        // LR
        if (balance > 1 && key > node.left.key) {
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }
        // RL
        if (balance < -1 && key < node.right.key) {
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
        }
        return node;
    }
    delete(key, mode = 'avl') {
        this.root = this._delete(this.root, key, mode);
    }
    _delete(node, key, mode) {
        if (!node)
            return null;
        if (key < node.key) {
            node.left = this._delete(node.left, key, mode);
        }
        else if (key > node.key) {
            node.right = this._delete(node.right, key, mode);
        }
        else {
            if (!node.left || !node.right) {
                node = node.left ? node.left : node.right;
            }
            else {
                const temp = this._findMin(node.right);
                node.key = temp.key;
                node.value = temp.value;
                node.right = this._delete(node.right, temp.key, mode);
            }
        }
        if (!node)
            return null;
        this.updateHeight(node);
        if (mode === 'bst') {
            return node;
        }
        const balance = this.getBalanceFactor(node);
        // LL
        if (balance > 1 && this.getBalanceFactor(node.left) >= 0) {
            return this.rotateRight(node);
        }
        // LR
        if (balance > 1 && this.getBalanceFactor(node.left) < 0) {
            node.left = this.rotateLeft(node.left);
            return this.rotateRight(node);
        }
        // RR
        if (balance < -1 && this.getBalanceFactor(node.right) <= 0) {
            return this.rotateLeft(node);
        }
        // RL
        if (balance < -1 && this.getBalanceFactor(node.right) > 0) {
            node.right = this.rotateRight(node.right);
            return this.rotateLeft(node);
        }
        return node;
    }
    _findMin(node) {
        let current = node;
        while (current.left) {
            current = current.left;
        }
        return current;
    }
    findMin() {
        return this.root ? this._findMin(this.root) : null;
    }
    findMax() {
        if (!this.root)
            return null;
        let current = this.root;
        while (current.right) {
            current = current.right;
        }
        return current;
    }
    search(key) {
        let current = this.root;
        while (current) {
            if (key === current.key) {
                return current.value;
            }
            else if (key < current.key) {
                current = current.left;
            }
            else {
                current = current.right;
            }
        }
        return null;
    }
    inOrder() {
        const result = [];
        this._inOrder(this.root, result);
        return result;
    }
    _inOrder(node, result) {
        if (node) {
            this._inOrder(node.left, result);
            result.push({ key: node.key, value: node.value });
            this._inOrder(node.right, result);
        }
    }
    preOrder() {
        const result = [];
        this._preOrder(this.root, result);
        return result;
    }
    _preOrder(node, result) {
        if (node) {
            result.push({ key: node.key, value: node.value });
            this._preOrder(node.left, result);
            this._preOrder(node.right, result);
        }
    }
    postOrder() {
        const result = [];
        this._postOrder(this.root, result);
        return result;
    }
    _postOrder(node, result) {
        if (node) {
            this._postOrder(node.left, result);
            this._postOrder(node.right, result);
            result.push({ key: node.key, value: node.value });
        }
    }
    toVisualFormat() {
        return this._toVisualFormat(this.root);
    }
    _toVisualFormat(node) {
        if (!node)
            return null;
        return {
            key: node.key,
            value: node.value,
            height: node.height,
            balanceFactor: this.getBalanceFactor(node),
            left: this._toVisualFormat(node.left),
            right: this._toVisualFormat(node.right)
        };
    }
}
exports.AvlTree = AvlTree;
