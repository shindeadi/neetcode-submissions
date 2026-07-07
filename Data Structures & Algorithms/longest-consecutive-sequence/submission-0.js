class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const uniqueNumSet = new Set(nums)
        let answer = 0
        for(let num of uniqueNumSet) {
            if(!uniqueNumSet.has(num-1)) {
                let currentStreak = 1
                let nextNum = num + 1
                while(uniqueNumSet.has(nextNum)) {
                    currentStreak += 1
                    nextNum += 1
                }
                answer = Math.max(answer, currentStreak)
            }
        }
        return answer;
    }
}
