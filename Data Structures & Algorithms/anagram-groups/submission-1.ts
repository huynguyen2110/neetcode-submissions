class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map<string, string[]>()

        for(let i = 0; i < strs.length; i++) {
            const charTimes: Record<string, number> = Object.fromEntries(  Array.from({ length: 26 }, (_, i) => [String.fromCharCode(97 + i), 0]))
            for(let j = 0; j < strs[i].length; j++) {
                charTimes[strs[i][j]] += 1;
            }
            
            const parseJson = JSON.stringify(charTimes)

            if(anagrams.has(parseJson)) {
                anagrams.set(parseJson, anagrams.get(parseJson).concat(strs[i]))
            } else {
                anagrams.set(parseJson, [strs[i]])
            }
        }

        return Array.from(anagrams.values())
    }
}
