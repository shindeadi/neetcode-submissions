class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        /*
        nums = [-1,0,1,2,-1,-4]
        sortedNums = [-4, -1, -1, 0, 1, 2]
        */
        nums.sort((a, b) => a-b)
        const numMap = {}
        const answer = []
        // for(let num of nums) {
        //     numMap[num] = true
        // }
        for(let i=0; i<nums.length; i++) {
            if (numMap[nums[i]] != undefined) {
                numMap[nums[i]] = numMap[nums[i]] + 1
            } else {
                numMap[nums[i]] = 1
            }
        }
        console.log(numMap)

        for(let i=0; i<nums.length; i++) {
            numMap[nums[i]] = numMap[nums[i]] - 1
            if (i>0 && nums[i] === nums[i-1]) continue;

            for(let j=i+1; j<nums.length; j++) {
                numMap[nums[j]] = numMap[nums[j]] - 1
                if (j>i+1 && nums[j] === nums[j-1]) continue;

                const requiredNum = -1 * (nums[i] + nums[j])
                if(numMap[requiredNum] > 0){
                    answer.push([nums[i], nums[j], requiredNum])
                }
            }
            for(let j=i+1; j<nums.length; j++) {
                numMap[nums[j]] = numMap[nums[j]] + 1
            }
        }
        // const uniqueArraySet = new Set(answer)
        // return [...uniqueArraySet.values()];
        return answer;
    }
}
