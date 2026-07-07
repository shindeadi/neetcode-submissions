class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        let valueArr
        if (this.keyStore.has(key)) {
            valueArr = this.keyStore.get(key)
        } else {
            valueArr = []
        }
        valueArr.push({timestamp: timestamp, value: value})
        this.keyStore.set(key, valueArr)
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        if (this.keyStore.has(key)) {
            const valueArr = this.keyStore.get(key)

            let left = 0;
            let right = valueArr.length -  1
            let previousValue = ""
            while(left <= right) {
                let mid = left + Math.floor((right - left) /2)

                if (valueArr[mid].timestamp == timestamp) {
                    return valueArr[mid].value
                }
                if (valueArr[mid].timestamp < timestamp) {
                    previousValue = valueArr[mid].value
                    left = mid + 1
                } else {
                    right = mid - 1
                }
            }
            return previousValue
        } else {
            return ""
        }
    }
}
