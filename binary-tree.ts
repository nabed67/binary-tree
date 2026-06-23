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
bt.preOrder();
