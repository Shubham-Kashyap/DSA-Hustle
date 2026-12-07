function longestCommonPrefix(strs) {

    let ptrA = 0
    let ptrB = 1
    let prefix = strs[0]
    while (ptrB < strs.length) {
        while (!strs[ptrB].startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
            if (prefix === "") return "";
        }
        ptrB++
    }

    return prefix;
};

console.log(longestCommonPrefix(["flower", "flow", "flight"])) // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"])) // "" 