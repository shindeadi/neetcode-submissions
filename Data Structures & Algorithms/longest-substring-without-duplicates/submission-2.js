class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        /**
         * zxyzxyz
         * abbdefgh
         * zwxayxvft
         * abcabcbb
         */
        // if (s.length < 2) {
        //     return s.length;
        // } 
        // const characters = s.split('')
        // let lastCharIndex = {}
        // let maxLongestSubstringLength = 1
        // let i=0, j=1
        // lastCharIndex[characters[i]] = i
        // while(i<s.length && j<s.length) {
        //     const characterAtJ = characters[j]
        //     if(lastCharIndex[characterAtJ] != undefined) {
        //         const duplicateCharIndex = lastCharIndex[characterAtJ]
        //         i = duplicateCharIndex + 1
        //         j = i + 1;
        //         lastCharIndex = {}
        //         // check how to reset object
        //         lastCharIndex[characters[i]] = i
        //     } else {
        //         lastCharIndex[characters[j]] = j
        //         maxLongestSubstringLength = Math.max(maxLongestSubstringLength, j-i+1)
        //         j++;
        //     }
        // }
        // return maxLongestSubstringLength
        let mp = new Map();
        let l = 0, res = 0;
        
        for (let r = 0; r < s.length; r++) {
            if (mp.has(s[r])) {
                l = Math.max(mp.get(s[r]) + 1, l);
            }
            mp.set(s[r], r);
            res = Math.max(res, r - l + 1);
        }
        return res;
    }   
}
