class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxWater = 0
        for(let i=0; i<heights.length; i++) {
            for(let j=i+1; j<heights.length; j++) {
                const width = j - i;
                const height = Math.min(heights[i], heights[j])
                maxWater = Math.max(maxWater, width*height)
            }
        }
        return maxWater
    }
}
