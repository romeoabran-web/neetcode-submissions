# brute force: calculate numer of each distinct letter and match it to the other string
# sort both by alphabetical order and equate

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
        if seen == seen2:
            return True
        return False