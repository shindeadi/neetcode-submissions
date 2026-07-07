class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        if (s[0] == "0") {
            return 0
        }
        let prevCombinations = 1
        let secondPrevCombination = 0
        let n = s.length
        for(let i=s.length-1; i>=0; i--) {
            let num = Number(s[i])
            console.log("num: ", num)
            let currentCombinations = prevCombinations
            if (num != 0) {
                // if can be included
                if(i+1 < n) {
                    let combinedNum = Number(s.substring(i, i+2))
                    console.log("combinedNum: ", combinedNum)
                    if (combinedNum < 27) {
                        currentCombinations += secondPrevCombination
                    }
                }
                // combinations += secondPrevCombination
                // else
                // combinations = prevCombinations
                // secondPrevCombination = prevCombinations
                // prevCombinations = currentCombinations
            } else {
                currentCombinations = 0
            }
            secondPrevCombination = prevCombinations
            prevCombinations = currentCombinations
        }
        return prevCombinations
    }
}
