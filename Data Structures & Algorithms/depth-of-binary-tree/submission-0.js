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
     * @return {number}
     * 
     */
    maxDepth(root) {
        return this.countHeight(root, 1)
    }

    countHeight(root, currentH) {
        if(root === null) return 0

        let leftH = this.countHeight(root.left, currentH+1)
        let rightH = this.countHeight(root.right, currentH+1)

        return Math.max(currentH, Math.max(leftH, rightH))
    }
}
