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
bt.postOrderRecursive();
