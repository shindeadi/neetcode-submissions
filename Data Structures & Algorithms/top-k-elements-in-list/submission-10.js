class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = {}
        nums.forEach(num => {
            count[num] = (count[num] || 0) + 1
        })

        const freqArr = Object.entries(count).map(([key, freq]) => [parseInt(key), freq]).sort((a,b) => {
            return b[1] - a[1]
        })

        return freqArr.slice(0, k).map(([key, _]) => key)

        // console.log(freqArr)
    }
}
