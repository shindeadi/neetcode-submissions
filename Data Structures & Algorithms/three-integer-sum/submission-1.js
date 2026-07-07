class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        /**
         * Input: nums = [-1,0,1,2,-1,-4]
         * 
         * [-4, -1, -1, 0, 1, 2]
         * {-4: 1, -1: 2, 0: 1, 1:1, 2: 1}
         * 
         * [-2, 1, 0]
         */
        nums.sort((a,b) => a-b)
        const numMap = new Map()
        for(let num of nums) {
            numMap.set(num, (numMap.get(num) || 0) + 1)
        }
        const result = []

        for(let i=0; i<nums.length; i++) {
            numMap.set(nums[i], numMap.get(nums[i]) - 1)
            if(i>0 && nums[i] === nums[i-1]) continue;
            if(nums[i] > 0) continue;

            for(let j=i+1; j<nums.length; j++) {
                const b = nums[j]
                numMap.set(b, numMap.get(b) - 1)
                if(j > i+1 && nums[j] === nums[j-1]) continue;
                const c = -1 * (nums[i] + b)
                if(numMap.get(c)>0) {
                    result.push([nums[i], b, c])
                }
                // numMap.set(b, numMap.get(b) + 1)
            }
            console.log('i is: ', i)
            console.log(numMap)
            console.log('result is: ', result)
            for(let j=i+1; j<nums.length; j++) {
                numMap.set(nums[j], numMap.get(nums[j])+1)
            }
        }
        return result;
    }
}
