class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        // hashmap O(n) space O(n) time complexity
        // sort, then parse O(n)Log(n), 

        const uniqueNumMap = new Map();
        let isDuplicatePresent = false

        nums.forEach((item, index) => {
            if (uniqueNumMap.get(item)) {
                // console.log()
                isDuplicatePresent = true
                // return true
            } else {
                uniqueNumMap.set(item, 1)
            }
        })
        return isDuplicatePresent
    }
}
