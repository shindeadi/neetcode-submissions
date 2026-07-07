class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        /*
            count number of occurances of each number using a Map
            [8,21,21,5,5,5]
            {8:1, 21: 2, 5: 3}

            Now create another array, with index as representing counts,
            values representing numbers which are coming that number of times
            0 -> NA
            1 -> [8]
            2 -> [21]
            3 -> [5]
            4 -> NA
            5 -> NA
            6 -> NA
        */
        const map = {}
        const answer = []
        for(let num of nums) {
            if (map[num]) {
                map[num] += 1
            } else {
                map[num] = 1
            }
        }
        const countArr = Array.from({ length: nums.length + 1 }, () => []);
        let t = k
        console.log(countArr)
        for (let key of Object.keys(map)) {
            let freq = map[key]
            countArr[freq].push(Number(key))
        }
        console.log(countArr)
        for(let i=countArr.length-1; i>0; i--) {
            if (countArr[i].length > 0 && t > 0) {
                answer.push(...countArr[i]);
                t -= countArr[i].length;
            }
            if (t ==0) {
                break;
            }
        }
        return answer;
    }
}
