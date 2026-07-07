class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniques = new Map()
        for(const num of nums) {
            if(uniques.get(num)) {
                return true
            } else {
                uniques.set(num, true)
            }
        }
        return false
    }
}
