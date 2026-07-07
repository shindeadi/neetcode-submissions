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
        // 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 ....... 57
        //                 4    2                        6    
        const frequency = new Map()
        // const freqMap = new Map()
        const frequencyArr = Array.from({length: nums.length+1}, () => [])
        const answer = []
        for(let num of nums) {
            frequency.set(num, (frequency.get(num) || 0) + 1)
        }
        for(const num of frequency.keys()) {
            const numFreq = frequency.get(num)
            frequencyArr[numFreq].push(num)
        }
        for(let i=nums.length; i>=0; i--) {
            if(frequencyArr[i].length>0) {
                let j=0;
                while(answer.length < k && j<frequencyArr[i].length) {
                    answer.push(frequencyArr[i][j])
                    j++;
                }
            }
        }
        return answer
        // nums.sort((a, b) => b - a)
        // nums.sort((a, b) => frequency.get(b) - frequency.get(a))
        // console.log(nums)
        // let t=0, i=0;
        // while(t<k && i<nums.length) {
        //     answer.push(nums[i])
        //     i += frequency.get(nums[i])
        //     t++;
        // }
        // return answer
    }
}
