class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        /*
            Input: nums = [1,2,4,6]

            Output: [48,24,12,8]

            multiplication of all = 

        */
        const answer = []
        for (let i=0; i< nums.length; i++) {
            let multiplication = 1
            for (let j=0; j<nums.length; j++) {
                if (i != j) {
                    multiplication *= nums[j]
                }
            }
            answer.push(multiplication)
        }
        return answer;
    }
}
