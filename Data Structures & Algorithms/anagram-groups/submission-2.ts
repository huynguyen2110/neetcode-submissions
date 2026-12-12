class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map<string, string[]>()

        for(let i = 0; i < strs.length; i++) {
            const charApppers = Array.from({length: 26}, (_, i) => 0)

            for(let j = 0; j < strs[i].length; j++) {
                const charIndex = strs[i][j].charCodeAt(0) - 97;
                charApppers[charIndex] += 1
            }

            const denoStr = charApppers.join("#")

            if(anagrams.has(denoStr)) {
                anagrams.get(denoStr).push(strs[i])
            } else {
                anagrams.set(denoStr, [strs[i]])
            }
        }

        return Array.from(anagrams.values())
    }
}
