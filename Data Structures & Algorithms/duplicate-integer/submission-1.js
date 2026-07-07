class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const sortedNums = [...nums].sort();
        let prev;
        for(let i=0; i<sortedNums.length; i++) {
            if(sortedNums[i] == prev) {
                return true;
            }
            prev = sortedNums[i];
        }
        return false
    }
}
