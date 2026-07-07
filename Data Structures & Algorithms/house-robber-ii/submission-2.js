class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length == 1) {
            return nums[0]
        }
        // if(nums.length % 2 == 0) {
        //     return this.robHelper(nums, 0, nums.length-1)
        // } else {
            let excludingFirstHouse = this.robHelper(nums, 1, nums.length-1)
            let excludingLastHouse = this.robHelper(nums, 0, nums.length-2)
            return Math.max(excludingFirstHouse, excludingLastHouse)
        // }
    }

    robHelper(nums, start, end) {
        let amtTillPrev = 0, amtTillSecondPrev = 0
        for(let i=start; i<=end; i++) {
            let temp = Math.max(amtTillPrev, amtTillSecondPrev + nums[i])
            amtTillSecondPrev = amtTillPrev
            amtTillPrev = temp
        }
        return amtTillPrev
    }
}
