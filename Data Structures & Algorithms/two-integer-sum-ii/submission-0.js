class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 0,
            end = numbers.length - 1;
        let answer = [];

        while (start < end) {
            const currentSum = numbers[start] + numbers[end];
            if (currentSum === target) {
                answer.push(start + 1, end + 1);
                return answer;
            } else if (currentSum < target) {
                start++;
            } else {
                end--;
            }
        }
        return answer;
    }
}
