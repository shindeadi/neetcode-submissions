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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let dummy = new ListNode(0, null)
        let c1 = list1
        let c2 = list2
        let result = dummy
        while(c1 && c2) {
            if(c1.val <= c2.val) {
                result.next = c1
                c1 = c1.next
            } else {
                result.next = c2
                c2 = c2.next
            }
            result = result.next
        }

        if(c1 != null) {
            result.next = c1
        }

        if(c2 != null) {
            result.next = c2
        }

        return dummy.next
    }
}
