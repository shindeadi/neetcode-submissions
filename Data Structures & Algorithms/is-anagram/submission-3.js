class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false
        }

        const firstStringCharMap = new Map();
        const firstStringArray = s.split('')

        for(let i=0; i< firstStringArray.length; i++) {
            let charCount = 1
            if(firstStringCharMap.has(firstStringArray[i])) {
                charCount += firstStringCharMap.get(firstStringArray[i])
            }
            firstStringCharMap.set(firstStringArray[i], charCount)
        }

        const secondStringCharMap = new Map();
        const secondStringArray = t.split('')
        for(let i=0; i< secondStringArray.length; i++) {
            let charCount = 1
            if(secondStringCharMap.has(secondStringArray[i])) {
                charCount += secondStringCharMap.get(secondStringArray[i])
            }
            secondStringCharMap.set(secondStringArray[i], charCount)
        }

        for (let [key, value] of firstStringCharMap) {
            // console.log(key, value)
            if(secondStringCharMap.has(key)) {
                if (value !== secondStringCharMap.get(key)) {
                    return false
                }
            } else {
                return false
            }
        }
        return true;
    }
}
