class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0
        let i=0, j=1;
        while(i<j && j<prices.length) {
            const possibleBuy = prices[i]
            const possibleSell = prices[j]
            maxProfit = Math.max(maxProfit, possibleSell - possibleBuy)
            if(possibleSell < possibleBuy) {
                i = j;
                j = i+1;
            } else{
                j++
            }
        }
        return maxProfit
    }
}
