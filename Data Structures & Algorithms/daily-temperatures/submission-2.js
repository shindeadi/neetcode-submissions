class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        /**
         * MONOTONOUSLY DECREASING STACK
         */
        const result = new Array(temperatures.length).fill(0)
        const stack = [] // temperature, index

        for(let i=0; i<temperatures.length; i++) {
            const currentTemp = temperatures[i]
            if(stack.length) {
                while (stack.length && currentTemp > stack[stack.length-1][0]) {
                    let [stackTopTemp, stackTopIndex] = stack[stack.length-1];
                    stack.pop()
                    result[stackTopIndex] = i - stackTopIndex;
                }
                stack.push([currentTemp, i])
            } else {
                stack.push([currentTemp, i])
            }
        }
        return result
    }
}
