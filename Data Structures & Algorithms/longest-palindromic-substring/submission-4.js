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
         * abaabad
         * ccc
         * ac
         * a
         */
        if(s.length == 1) {
            return s
        }
        let answer = s[0]
        for(let i=0; i<s.length; i++) {
            let j = i-1, k = i+1;
            while(j>=0 && k<s.length) {
                if(s[j] == s[k]) {
                    let tempLength = k-j+1
                    if(tempLength > answer.length) {
                        answer = s.substring(j, k+1)
                    }
                    j--;
                    k++;
                } else {
                    break;
                }
            }
            j = i-1
            k = i;
            while(j>=0 && k<s.length) {
                if(s[j] == s[k]) {
                    let tempLength = k-j+1
                    if(tempLength > answer.length) {
                        answer = s.substring(j, k+1)
                    }
                    j--;
                    k++;
                } else {
                    break;
                }
            }
        }
        return answer;
    }
}
