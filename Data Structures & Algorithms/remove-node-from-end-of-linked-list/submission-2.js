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
        let current = head
        let listLength = 0
        while(current) {
            current = current.next
            listLength += 1
        }
        let indexOfNodeToBeRemoved = listLength - n
        let prevNode = null
        let nextNode = null
        let tempIndex = 0
        current = head
        while(tempIndex<indexOfNodeToBeRemoved) {
            prevNode = current
            current = current.next
            tempIndex += 1
        }
        if (current) {
            nextNode = current.next
        }
        if(prevNode) {
            prevNode.next = nextNode
        } else {
            head = current.next
            current.next = null
        }
        return head
        // if (nextNode) {
        //     return head
        // } else {
        //     return null
        // }
    }
}
