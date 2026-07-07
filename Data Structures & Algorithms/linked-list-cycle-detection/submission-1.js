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
     * @return {boolean}
     */
    hasCycle(head) {
        let single = head
        let double = head
        while(single && double) {
            single = single.next

            if(double.next) {
                double = double.next.next
            } else {
                return false
            }
            if(single == double) {
                return true
            }
        }
        return false
    }
}
