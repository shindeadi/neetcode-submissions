class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        /*
            abbd
            // a: 97 z: 122
            // A: 65 Z: 90
        */
        if(s.length === 1) {
            return true;
        }
        const strArr = s.split('').filter(item => {
            const asciiVal = item.charCodeAt('0')
            if (
                (asciiVal>=65 && asciiVal<=90) ||
                (asciiVal>=97 && asciiVal<=122) ||
                (asciiVal>=48 && asciiVal<=57)
                ) {
                return true
            } else {
                return false
            }
        }).map(item => item.toLowerCase())
        let i=0;
        let j=strArr.length-1;
        while(i<j) {
            if (strArr[i] != strArr[j]) {
                return false
            }
            i++;
            j--;
        }
        return true;
    }
}
