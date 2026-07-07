class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let answer = []
        for(let i=0; i<nums.length-1; i++) {
            for (let j=i+1; j<nums.length; j++) {
                if(nums[i] + nums[j] == target) {
                    answer.push(i);
                    answer.push(j);
                }
            }
        }
        return answer;
    }
}
