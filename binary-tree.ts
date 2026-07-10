class TreeNode<T extends string | number> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  root: TreeNode<number> | null;

  constructor() {
    this.root = null;
  }

  insert(value: number) {
    const newNode = new TreeNode(value);

    if (this.root === null) {
      this.root = newNode;
      return;
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift()!;

      if (node.left == null) {
        node.left = newNode;
        return;
      } else {
        queue.push(node.left);
      }

      if (node.right == null) {
        node.right = newNode;
        return;
      } else {
        queue.push(node.right);
      }
    }
  }

  search(value: number): boolean {
    if (this.root === null) return false;

    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift()!;

      if (node.value === value) {
        return true;
      }

      if (node.left) {
        queue.push(node.left);
      }

      if (node.right) {
        queue.push(node.right);
      }
    }
    return false;
  }

  levelOrder() {
    if (this.root === null) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift()!;
      console.log(node.value);

      if (node.left) {
        queue.push(node.left);
      }

      if (node.right) {
        queue.push(node.right);
      }
    }
  }

  preOrder() {
    if (this.root === null) return;

    const stack = [this.root];

    while (stack.length > 0) {
      const node = stack.pop()!;
      console.log(node.value);

      if (node.right) {
        stack.push(node.right);
      }

      if (node.left) {
        stack.push(node.left);
      }
    }
  }

  inOrder() {
    if (this.root === null) return;

    let current = this.root;
    const stack: TreeNode<number>[] = [];

    while (stack.length > 0 || current !== null) {
      while (current !== null) {
        stack.push(current);
        current = current.left!;
      }

      current = stack.pop()!;
      console.log(current.value);
      current = current.right!;
    }
  }

  postOrder() {
    if (this.root === null) return;

    let current = this.root;
    const stack: TreeNode<number>[] = [];
    let lastVisited: TreeNode<number> | null = null;

    while (stack.length > 0 || current !== null) {
      if (current !== null) {
        stack.push(current);
        current = current.left!;
      } else {
        const peekNode = stack[stack.length - 1];
        if (peekNode.right !== null && lastVisited !== peekNode.right) {
          current = peekNode.right;
        } else {
          console.log(peekNode.value);
          lastVisited = stack.pop()!;
        }
      }
    }
  }

  preOrderRecursive(node = this.root) {
    if (node === null) return;

    console.log(node.value);
    this.preOrderRecursive(node.left);
    this.preOrderRecursive(node.right);
  }

  inOrderRecursive(node = this.root) {
    if (node === null) return;

    this.inOrderRecursive(node.left);
    console.log(node.value);
    this.inOrderRecursive(node.right);
  }

  postOrderRecursive(node = this.root) {
    if (node === null) return;

    this.postOrderRecursive(node.left);
    this.postOrderRecursive(node.right);
    console.log(node.value);
  }

  getHeight(node = this.root): number {
    if (node === null) return 0;

    const left = this.getHeight(node.left);
    const right = this.getHeight(node.right);

    return Math.max(left, right) + 1;
  }

  getLeafNodes(node = this.root): number[] {
    if (node === null) return [];

    if (node.left === null && node.right === null) {
      return [node.value];
    }

    const leftLeaves = this.getLeafNodes(node.left);
    const rightLeaves = this.getLeafNodes(node.right);
    return [...leftLeaves, ...rightLeaves];
  }

  getLevelOfNode(value: number, node = this.root, level = 1): number {
    if (node === null) return 0;

    if (node.value === value) return level;

    const leftLevel = this.getLevelOfNode(value, node.left, level + 1);
    if (leftLevel !== 0) return leftLevel;

    const rightLevel = this.getLevelOfNode(value, node.right, level + 1);
    return rightLevel;
  }
}

const bt = new BinaryTree();

bt.insert(10);
bt.insert(20);
bt.insert(30);
bt.insert(40);
bt.insert(50);
bt.insert(60);
bt.insert(70);

// console.log(bt);
// bt.levelOrder();
// bt.preOrder();
// bt.postOrder();

// bt.preOrderRecursive();
// bt.inOrderRecursive();
// bt.postOrderRecursive();

// console.log(bt.search(30));
// console.log(bt.search(100));

// console.log(bt.getHeight());
// console.log(bt.getLeafNodes());

console.log(bt.getLevelOfNode(50));
