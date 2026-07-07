class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        // I said it and I will do it.
        // if(s.length < 2) {
        //     return s.length
        // }

        // let n = s.length
        // let answer = 0
        // let dp = Array.from({length: n}, () => Array(n).fill(false))
        // for(let i=n-1; i>=0; i--) {
        //     for(let j=i; j<n; j++) {
        //         if (s[i] === s[j] &&
        //         (j-i <= 2 || dp[i+1][j-1])) {
        //             dp[i][j] == true
        //             answer += 1
        //         }
        //     }
        // }
        // return answer
        let res = 0;
        const n = s.length;
        const dp = Array.from({ length: n }, () => Array(n).fill(false));

        for (let i = n - 1; i >= 0; i--) {
            for (let j = i; j < n; j++) {
                if (s[i] === s[j] && 
                    (j - i <= 2 || dp[i + 1][j - 1])) {
                        
                    dp[i][j] = true;
                    res++;
                }
            }
        }

        return res;
    }
}
