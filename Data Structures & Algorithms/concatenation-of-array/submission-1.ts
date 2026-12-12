class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {

        const length = nums.length
        for(let i = 0; i < length; i++) {
            nums.push(nums[i])
        }
        return nums
    }
}
