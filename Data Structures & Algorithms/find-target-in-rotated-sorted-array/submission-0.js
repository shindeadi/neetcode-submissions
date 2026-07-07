class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let low = 0
        let high = nums.length - 1
        let targetIndex = -1

        while(low<=high) {
            let mid = low + Math.floor((high-low)/2)

            if (nums[mid] == target) {
                return mid;
            }

            if (nums[low] <= nums[mid]) {
                // left sorted portion
                if (target < nums[low] || target > nums[mid])
                {
                    // move to right portion
                    low = mid + 1
                } else {
                    high = mid
                }
            } else {
                // right sorted portion
                if (target < nums[mid] || target > nums[high]) {
                    high = mid - 1
                } else {
                    low = mid
                }
            }
        }
        return targetIndex;
    }
}
