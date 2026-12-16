# brute force: calculate numer of each distinct letter and match it to the other string
# sort both by alphabetical order and equate

class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        if sorted(s) == sorted(t):
            return True
        return False
        
        