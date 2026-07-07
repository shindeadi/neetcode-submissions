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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if(lists.length == 0) {
            return null
        }
        
        while(lists.length > 1) {
            const mergedLists = []
            for(let i=0; i<lists.length; i+=2) {
                let l1Head = lists[i]
                let l2Head = (i+1) < lists.length ? lists[i+1] : null
                // console.log(`i: ${i} l1Head: ${JSON.stringify(l1Head)} l2Head: ${JSON.stringify(l2Head)}`)

                mergedLists.push(this.mergeTwoSortedLists(l1Head, l2Head))
            }
            lists = mergedLists
        }
        return lists[0]
    }

    mergeTwoSortedLists(l1, l2) {
        let dummyNode = new ListNode(0, null)
        let current = dummyNode

        while(l1 && l2) {
            if (l1.val < l2.val) {
                current.next = l1
                l1 = l1.next
            } else {
                current.next = l2
                l2 = l2.next
            }
            current = current.next
        }

        if(l1) {
            current.next = l1
        }

        if(l2) {
            current.next = l2
        }

        return dummyNode.next
    }
}
