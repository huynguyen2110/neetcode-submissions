class MyHashMap {
    private buckets: number[] = new Array(1000001).fill(-1);
    constructor() {}

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        this.buckets[key] = value
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        return this.buckets[key]
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        this.buckets[key] = -1
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */
