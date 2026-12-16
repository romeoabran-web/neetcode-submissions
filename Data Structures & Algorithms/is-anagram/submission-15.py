# Linear scan both strings and create hashtables with key equal to the letter and value to the running count of that letter. Hashtables should be equal if the strings are anagrams.

class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        seen = {}
        for c in s:
            seen[c] = 1 + seen.get(c,0)
        seen2 = {}
        for d in t:
            seen2[d]= 1 + seen2.get(d,0)
        return seen == seen2