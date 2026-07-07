class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        /**
         * [9,1,4,2,3,3,7]
         * max min
         * 9 9
         * 9 1
         * 
         */
        const numMap = {}
        let answer = 0
        for(let num of nums) {
            let valueForNum = 1 
            for(let [key, val] of Object.entries(numMap)) {
                if(key < num) {
                    valueForNum = Math.max(valueForNum, val + 1)
                }
            }
            answer = Math.max(answer, valueForNum)
            numMap[num] = valueForNum
        }
        return answer;
    }
}
