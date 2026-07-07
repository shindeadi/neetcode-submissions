class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        /*
            We need to create a number map, store index of
            every number while traversing the array
        */
        const numberIndexMap = new Map();
        const answer = []

        for (let i=0; i<nums.length; i++) {
            const requiredNum = target - nums[i];
            if (numberIndexMap.has(requiredNum)) {
                const requiredNumIndex = numberIndexMap.get(requiredNum)
                answer.push(i, requiredNumIndex)
            } else {
                numberIndexMap.set(nums[i], i)
            }
        }
        return answer
    }
}
