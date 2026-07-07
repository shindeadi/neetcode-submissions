class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const hashMap = new Map();
        const answer = []

        for(let i=0; i<nums.length; i++) {
            const currentNum = nums[i];
            const requiredNum = target - nums[i];

            if (hashMap.has(requiredNum)) {
                const index = hashMap.get(requiredNum)
                answer.push(i, index)
                break;
            } else {
                hashMap.set(currentNum, i)
            }
        }

        return answer;
    }
}
