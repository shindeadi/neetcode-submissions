class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let low = 0
        let high = nums.length - 1
        let mid = 0
        let minimum = 1001

        while(low <= high) {
            mid = low + Math.floor((high-low)/2)

            if (nums[low] <= nums[mid]) {
                minimum = Math.min(minimum, nums[low])
                low = mid + 1
            } else if (nums[mid] < nums[high]) {
                minimum = Math.min(minimum, nums[mid])
                high = mid - 1
            }
        }
        return minimum
    }
}
