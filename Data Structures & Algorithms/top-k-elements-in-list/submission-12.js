class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        /**
         * [11,22,22,33,33,33,44,55,55]
         * {
         *  11: 1,
         *  22: 2,
         *  33: 3,
         *  44: 1,
         *  55: 2
         * }
         * 
         buckets
         0[]
         1[11,44]
         2[22,55]
         3[33]
         4[]
         5[]
         6[]
         */
        const count = {}
        let result = []
        for(const num of nums) {
            count[num] = (count[num] || 0) + 1
        }

        let buckets = Array.from({length: nums.length + 1}, () => [])
        // console.log('buckets0', buckets)

        for(const num in count) {
            // console.log('parseInt(num)', parseInt(num))
            // let currentBucket = buckets[count[parseInt(num)]].push(parseInt(num))
            let currentBucket = buckets[count[parseInt(num)]]
            currentBucket.push(parseInt(num))
            // console.log('currentBucket', currentBucket)
            buckets[count[num]] = currentBucket
        }
        // console.log('buckets', buckets)

        for(let bucketIndex = buckets.length - 1; bucketIndex>=0; bucketIndex--) {
            for(let id=0; id<buckets[bucketIndex].length; id++) {
                result.push(buckets[bucketIndex][id])
                if(result.length == k) {
                    return result
                }
            }
        }
        return result;
    }
}
