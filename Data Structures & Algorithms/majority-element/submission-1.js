class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let result = {};
        for (let num of nums) {
            if (result[num] === undefined) {
                result[num] = 1;
            } else {
                result[num]++;
            }
            if (result[num] > nums.length / 2) {
                return num;
            }
        }
    }
}
