class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        /*
            both strings should have same number of chars
            characters should be same, and count of each character
            should also be same
        */
        if (s.length !== t.length) {
            return false
        }
        
        let isAnagramBool = true

        // Hashmaps for storing counts of each character
        const firstStringMap = new Map();
        const secondStringMap = new Map();

        const firstArray = s.split('')
        const secondStringCharArray = t.split('')

        firstArray.forEach(item => {
            let count = 1
            if (firstStringMap.has(item)) {
                const oldCount = firstStringMap.get(item)
                count += oldCount
            }
            firstStringMap.set(item, count)
        })

        secondStringCharArray.forEach(item => {
            let count = 1
            if (secondStringMap.has(item)) {
                const oldCount = secondStringMap.get(item)
                count += oldCount
            }
            secondStringMap.set(item, count)
        })

        const arr = [...firstStringMap.keys()]
        arr.forEach(item => {
            if (!secondStringMap.has(item)) {
                isAnagramBool = false
            } else if (firstStringMap.get(item) !== secondStringMap.get(item)) {
                isAnagramBool = false
            }
        })

        return isAnagramBool;
    }
}
