# grab first element, linear scan rest for target - that value. repeat as you move along
# make hash table as we linear scan the array, if the hash table contains target - j then return both those indices. 
# key is the integer, value is the index
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hash = {}
        for i in range(len(nums)):
            if (target - nums[i]) in hash:
                return [hash.get(target - nums[i]),i]
            hash[nums[i]]=i


        