class MyHashSet {
    private readonly SIZE = 10007;
    private buckets: number[][] = Array.from({ length: this.SIZE }, () => []);

    constructor() {}

    hash(key: number): number {
        return key % this.SIZE
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key: number): void {
        const index = this.hash(key)
        if(!this.contains(key)) {
            this.buckets[index].push(key)
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        const index = this.hash(key)
        if(this.contains(key)) {
            this.buckets[index] = this.buckets[index].filter(item => item !== key)
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key: number): boolean {
        const index = this.hash(key)
        const bunch = this.buckets[index]
        return bunch.includes(key)
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */
