class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let numMap = new Map();
        const answer = []
        for(let i=0; i<nums.length; i++) {
            const requiredNum = target - nums[i];
            if(numMap.has(requiredNum)) {
                answer.push(i, numMap.get(requiredNum))
            }
            numMap.set(nums[i], i)
        }
        return answer
    }
}
