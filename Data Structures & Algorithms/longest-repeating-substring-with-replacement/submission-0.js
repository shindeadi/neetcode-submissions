class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        /**
         * Input: s = "AAABABB", k = 1
         * 
         */
        let answer = 0
        const sArr = s.split('')
        for (let i=0; i<s.length; i++) {
            const substrMap = new Map();
            let maxOccuranceInSubstr = 0;
            for (let j=i; j<s.length; j++) {
                substrMap.set(sArr[j], (substrMap.get(sArr[j]) || 0) + 1)
                maxOccuranceInSubstr = Math.max(maxOccuranceInSubstr, substrMap.get(sArr[j]))
                let currentStringLength = j - i + 1;
                if (currentStringLength <= maxOccuranceInSubstr + k) {
                    answer = Math.max(answer, currentStringLength)
                }
            }
        }
        return answer;
    }
}
