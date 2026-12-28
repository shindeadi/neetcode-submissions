class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        /**
         * [1,2,4,6]
         * [1,1,2,8]
         * productFromRight = 1 6 24 48
         * [48,24,12,8]
         * 
         * []
         */
        const result = new Array(nums.length).fill(1)
        for(let i=1; i<nums.length; i++) {
            result[i] = nums[i-1]*result[i-1]
        }
        // console.log('result', result)
        let productFromRight = 1
        for(let i=nums.length-1; i>=0; i--) {
            // console.log('productFromRight', productFromRight)
            result[i] = result[i] * productFromRight
            // console.log('result[i]', result[i])
            productFromRight = productFromRight * nums[i]
        }
        return result;
    }
}
