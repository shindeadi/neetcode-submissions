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
     * @return {ListNode}
     */
    reverseList(head) {
        let tempPrev = null
        let tempNext = null
        let current = head
        while(current) {
            tempNext = current.next
            current.next = tempPrev
            tempPrev = current
            current = tempNext
        }
        return tempPrev
    }
}
