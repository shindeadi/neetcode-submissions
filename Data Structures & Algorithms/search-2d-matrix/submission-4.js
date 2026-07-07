class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let m = matrix.length
        let n = matrix[0].length
        let row = 0

        if (target < matrix[row][0]) {
                return false
        }

        while(row < m) {
            if (target >= matrix[row][0] && target <= matrix[row][n-1]){
                break;
            }
            row ++;
        }

        if (row == m) {
            return false;
        }

        let left = 0
        let right = n - 1;
        while(left <= right) {
            let mid = left + Math.floor((right-left)/2)

            if (matrix[row][mid] == target) {
                return true
            }

            if (target < matrix[row][mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        return false;
    }
}
