# grab first element, linear scan rest for target - that value. repeat as you move along
# make hash table as we linear scan the array, if the hash table contains target - j then return both those indices. 
# key is the integer, value is the index
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i in range(len(nums)):
            diff = target - nums[i]
            if (diff) in seen:
                return [seen.get(diff),i]
            seen[nums[i]]=i


        