class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        // ["need", "code", "0#"]
        // 42#need4#code2#0#
        // ["neet","code","love","you"]
        // 4#need4#code4#love3#you
        const counts = []
        let answer = ""
        for(let str of strs) {
            counts.push(str.length)
            answer += `${str.length}#${str}`
        }
        console.log(answer)
        return answer
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const decodedStrings = []
        let i = 0
        while(i< str.length) {
            let endIndex = i+1;
            console.log(`i: ${i}`)
            for(let j=i+1; j<str.length; j++) {
                if (str[j] == "#") {
                    endIndex = j
                    break;
                } else {
                    endIndex = j
                }
            }
            console.log(`endIndex: ${endIndex}`)
            const numOfChars = parseInt(str.substring(i, endIndex))
            i += (endIndex - i) + 1
            console.log(`numOfChars: ${numOfChars}`)
            const currentStr = str.substring(i, i + numOfChars)
            i += numOfChars
            console.log(`currentStr: ${currentStr}`)
            decodedStrings.push(currentStr)
        }
        return decodedStrings;
    }
}
