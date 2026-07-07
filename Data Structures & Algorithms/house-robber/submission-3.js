class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        /**
         * Input: nums = [2,9,8,3,6]
         * Output: 16
         * [2,9,8,31,6,1]
         */
        if(nums.length == 1) {
            return nums[0]
        }
        // let amountIncludingHouse = new Array(nums.length).fill(0)
        // let amountExcludingHouse = new Array(nums.length).fill(0)
        let includingPrevHouse = 0, excludingPrevHouse = 0;
        let including2ndPrevHouse = 0, excluding2ndPrevHouse = 0;
        for(let i=0; i<nums.length; i++) {
            let amountExcludingCurrentHouse = (i-1) >= 0 ?
            Math.max(includingPrevHouse,excludingPrevHouse) 
            : 0
            let amountIncludingCurrentHouse = (i-2) >= 0 ?
            Math.max(including2ndPrevHouse, excluding2ndPrevHouse) + nums[i] :
            nums[i]
            including2ndPrevHouse = includingPrevHouse
            excluding2ndPrevHouse = excludingPrevHouse
            includingPrevHouse = amountIncludingCurrentHouse
            excludingPrevHouse = amountExcludingCurrentHouse
            // amountIncludingHouse[i] = amountIncludingCurrentHouse
        }
        // return Math.max(amountExcludingHouse[nums.length-1], amountIncludingHouse[nums.length-1])
        return Math.max(includingPrevHouse, excludingPrevHouse)
    }
}
