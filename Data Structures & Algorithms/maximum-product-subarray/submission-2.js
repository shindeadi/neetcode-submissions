class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    getMaxOf3(first, second, third) {
        let temp1 = first > second ? first : second
        let temp2 = temp1 > third ? temp1 : third
        return temp2
    }
    getMinOf3(first, second, third) {
        let temp1 = first < second ? first : second
        let temp2 = temp1 < third ? temp1 : third
        return temp2
    }
    maxProduct(nums) {
        if(nums.length == 1) {
            return nums[0]
        }
        let maxProduct = -Infinity
        // let lowAmt = maxProduct
        // let highAmt = maxProduct
        let temp1 = nums[0], temp2 = 1
        for(let i=1; i<nums.length; i++) {
            let option1 = temp1 * nums[i]
            let option2 = temp2 * nums[i]
            let option3 = nums[i]
            temp1 = this.getMaxOf3(option1, option2, option3)
            temp2 = this.getMinOf3(option1, option2, option3)
            maxProduct = Math.max(temp1, maxProduct)
        }
        return maxProduct
    }
}
