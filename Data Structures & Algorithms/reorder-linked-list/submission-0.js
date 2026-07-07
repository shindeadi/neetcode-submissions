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
     * @return {void}
     */
    reorderList(head) {
        let listLength = 0
        let current = head
        let stack = []
        while(current) {
            current = current.next
            listLength += 1
        }
        let elementsToMove = Math.floor((listLength-1)/2)
        let breakPoint = listLength - elementsToMove
        console.log(`breakPoint: ${breakPoint}`)
        // current = head
        let secondPointer = head
        let prev = head
        while(breakPoint) {
            breakPoint--;
            prev = secondPointer
            secondPointer = secondPointer.next
        }
        prev.next = null
        while(secondPointer) {
            stack.push(secondPointer)
            secondPointer = secondPointer.next
        }
        current = head
        let tempCurrentNext
        while(stack.length) {
            let elementToBeInserted = stack.pop()
            tempCurrentNext = current.next
            current.next = elementToBeInserted
            elementToBeInserted.next = tempCurrentNext
            current = tempCurrentNext
        }
        // let tempSecondNext
        // while(current && secondPointer) {
        //     tempCurrentNext = current.next
        //     tempSecondNext = secondPointer.next
        //     current.next = secondPointer
        //     secondPointer.next = tempCurrentNext
        //     current = tempCurrentNext
        //     secondPointer = tempSecondNext
        // }
    }
}
