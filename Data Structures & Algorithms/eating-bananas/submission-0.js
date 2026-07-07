class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    // timeForK(piles, k) {
    //     const totalTime = 0;
    //     for(let i=0; i<piles.length; i++) {
    //         totalTime += Math.ceil(piles[i]/k)
    //     }
    //     return totalTime
    // }

    minEatingSpeed(piles, h) {
        /**
         * Input: piles = [1,4,3,2], h = 9 
         * Output: 2
         * k = [1, 2, 3, 4]
         */
        let maxP = 0
        for(let i=0; i<piles.length; i++) {
            maxP = Math.max(piles[i], maxP)
        }

        let left = 0, right = maxP;
        let answer = maxP;
        while(left <= right) {
            let mid = left + Math.floor((right - left)/2)

            let timeForMid = 0
            for(let i=0; i<piles.length; i++) {
            timeForMid += Math.ceil(piles[i]/mid)
            }

            if (timeForMid <= h) {
                answer = Math.min(answer, mid)
            }

            // if (timeForMid < h) {
            //     left = mid + 1;
            // } else {
            //     right = mid - 1
            // }
            if (timeForMid > h) {
                left = mid + 1
            } else {
                right = mid - 1
            }
        }
        return answer;
    }
}
