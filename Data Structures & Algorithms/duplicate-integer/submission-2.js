class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // approach 1: using sorting
        // nlogn time complexity
        // const sortedNums = [...nums].sort();
        // let prev;
        // for(let i=0; i<sortedNums.length; i++) {
        //     if(sortedNums[i] == prev) {
        //         return true;
        //     }
        //     prev = sortedNums[i];
        // }
        // return false

        // approach2
        // using hashmap
        const uniqueNumberMap = new Map();
        for(let i=0; i<nums.length; i++) {
            if (uniqueNumberMap.has(nums[i])) {
                return true
            }
            uniqueNumberMap.set(nums[i], true)
        }
        return false
    }
}
