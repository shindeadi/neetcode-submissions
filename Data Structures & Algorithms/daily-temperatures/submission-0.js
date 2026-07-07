class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        /**
         * Monotonously Decreasing Stack
         */

        const result = new Array(temperatures.length).fill(0)
        const stack = [] // [index, temp]

        for (let i=0; i<temperatures.length; i++) {
            while(stack.length && stack[stack.length-1][1] < temperatures[i]) {
                const [stackTopIndex, stackTopTemp] = stack.pop()
                result[stackTopIndex] = i - stackTopIndex
            }
            stack.push([i, temperatures[i]])
        }
        return result
    }
}
