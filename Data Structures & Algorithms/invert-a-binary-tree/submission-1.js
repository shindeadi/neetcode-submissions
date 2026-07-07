/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     * [2,3] current = 1
     * [3,4,5]
     */
    invertTree(root) {
        if (root === null) return root;
        const arr = []
        arr.push(root)

        while(arr.length) {
            let current = arr.shift()
            if(current.left) arr.push(current.left);
            if(current.right) arr.push(current.right);
            let temp = current.left
            current.left = current.right
            current.right = temp
        }


        return root
    }
}
