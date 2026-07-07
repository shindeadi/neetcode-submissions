/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let dummy = new ListNode(0, null)
        dummy.next = head
        let right = head
        for(let i=0; i<n; i++) {
            right = right.next
        }
        let left = dummy
        while(right) {
            right = right.next
            left = left.next
        }
        let tempNext = left.next ? left.next.next : null
        left.next = tempNext
        return dummy.next
    }
}
