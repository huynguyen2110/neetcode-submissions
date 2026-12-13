class MyHashMap {
    private buckets: number[] = Array.from({ length: 100001 }, () => null);
    constructor() {}

    isExit(key: number): boolean {
        return this.buckets[key] != null
    }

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
        if(this.isExit(key)) {
            return this.buckets[key]
        } else {
            return -1
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        this.buckets[key] = null
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */
