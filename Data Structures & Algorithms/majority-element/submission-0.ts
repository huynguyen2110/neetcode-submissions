class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums: number[]): number {
        const length = nums.length
        const appearMap = new Map<number, number>()

        for(let i = 0; i < nums.length; i++) {
            if(appearMap.has(nums[i])) {
                appearMap.set(nums[i], (appearMap.get(nums[i]) || 0) + 1) 
            } else {
                appearMap.set(nums[i], 1)
            }

            if(appearMap.get(nums[i]) > length/2){
                return nums[i]
            }
        }   
    }
}
