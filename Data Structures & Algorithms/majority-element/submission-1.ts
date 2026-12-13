class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums: number[]): number {
        let res = 0
        let count = 0

        for(let i = 0; i < nums.length; i++) {
            if(count == 0) {
                res = nums[i]
            }
            if(res == nums[i]) {
                count += 1
            } else {
                count -= 1
            }
        }

        return res
    }
}
