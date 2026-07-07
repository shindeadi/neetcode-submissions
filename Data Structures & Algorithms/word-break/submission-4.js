class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        let dp = {}

        const dfs = (str) => {
            if (str == "") {
                return true;
            }
            if (str in dp) {
                return dp[str]
            }
            for(let word of wordDict) {
                if (word.length <= str.length) {
                    let temp = str.substring(0, word.length)
                    let remainingStr = str.substring(word.length, str.length)
                    if (temp === word && dfs(remainingStr)) {
                        dp[str] = true
                        return true
                    }
                }
            }
            dp[str] = false
            return false
        }

        return dfs(s)
        }
}
