#hash table for each string, m many strings
# takes longest O(n) to get hash table for each string
# hash within hash?? need to keep the index of string in list attached to its hash
# use a hash as a key?
class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        group = defaultdict(list)
        for s in strs:
            count = [0] * 26
            for c in s:
                count[ord(c) - ord('a')] += 1
            group[tuple(count)].append(s)
        return list(group.values())
        