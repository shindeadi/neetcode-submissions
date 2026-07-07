class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    isPalindrome(s) {
        let i=0, j = s.length-1;
        let isPalindromeString = true
        while(j>i) {
            if(s[i] !== s[j]) {
                isPalindromeString = false
                break
            }
            i++;
            j--;
        }
        return isPalindromeString
    }
    longestPalindrome(s) {
        /**
         * ababd
         * 112233444556999887745
         * bdfsnlnkcacacb
         */
        let answer = ""
        for(let i=0; i<s.length; i++) {
            for(let j=i; j<s.length; j++) {
                let subStr = s.substring(i, j+1)
                if(this.isPalindrome(subStr)) {
                    if(subStr.length > answer.length) {
                        answer = subStr
                    }
                }
            }
        }
        return answer;
    }
}
