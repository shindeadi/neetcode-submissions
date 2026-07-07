class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // GO THROUGH THE BRUTEFORCE
        // IMPLEMENTATION AS WELL
        // 1: 1, 2: 2, 3: 3
        // 2: 10, 4: 8, 6:57
        const frequency = new Map()
        const answer = []
        for(let num of nums) {
            frequency.set(num, (frequency.get(num) || 0) + 1)
        }
        nums.sort((a, b) => b - a)
        nums.sort((a, b) => frequency.get(b) - frequency.get(a))
        console.log(nums)
        // for(let i=0; i<k; i++) {
        //     answer.push(nums[i])
        // }
        // 3 3 3 2 2 1
        let t=0, i=0;
        while(t<k && i<nums.length) {
            answer.push(nums[i])
            i += frequency.get(nums[i])
            t++;
        }
        return answer
    }
}
