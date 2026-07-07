class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxWater = 0
        let i=0, j=heights.length-1;
        while(i<j) {
            const width = j - i;
            const height = Math.min(heights[i], heights[j])
            maxWater = Math.max(maxWater, width * height)

            if (heights[i] < heights[j]) {
                i++
            } else {
                j--;
            }
        }
        return maxWater
    }
}
