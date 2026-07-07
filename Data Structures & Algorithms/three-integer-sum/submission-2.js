class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        /**
         * [-1, 0, 1, 2, -1, -4]
         * [-4, -1, -1, 0, 1, 2]
         */
        nums.sort((a, b) => a - b)
        const triplets = []

        for(let i=0; i<nums.length-2; i++) {
            if(i>0 && nums[i-1] == nums[i]) continue;
            let l = i+1, r =  nums.length-1;
            while(l<r) {
                let currentSum = nums[i] + nums[l] + nums[r]
                if(currentSum < 0) {
                    l++;
                } else if (currentSum > 0) {
                    r--;
                } else {
                    triplets.push([nums[i], nums[l], nums[r]])
                    l++;
                    r--;
                    while(l<r && nums[l] === nums[l-1]) {
                        l++;
                    }
                }
            }
        }
        return triplets;
    }
}
