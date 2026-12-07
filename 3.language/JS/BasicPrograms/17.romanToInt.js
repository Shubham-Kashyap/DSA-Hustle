const values = [
    1000, 900, 500, 400,
    100, 90, 50, 40,
    10, 9, 5, 4, 1
];

const symbols = [
    "M", "CM", "D", "CD",
    "C", "XC", "L", "XL",
    "X", "IX", "V", "IV", "I"
];

function romanToInt(s) {
    let num = 0;
    for (let i = 0; i < s.length; i++) {

        if (s[i]) {
            const current = values[symbols.indexOf(s[i])]
            const next = values[symbols.indexOf(s[i + 1])] ? values[symbols.indexOf(s[i + 1])] : 0
            if (current >= next) {
                num += current
            }
            else num -= current
        }

    }
    return num
}




console.log(romanToInt("III")) // 3
console.log(romanToInt("IV")) // 4
console.log(romanToInt("IX")) // 9
console.log(romanToInt("LVIII")) // 58
console.log(romanToInt("MCMXCIV")) // 1994


/**
 * Optimized solution
 */
function romanToInt(s) {
    const values = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    let num = 0;

    for (let i = 0; i < s.length; i++) {
        const current = values[s[i]];
        const next = values[s[i + 1]] ? values[s[i + 1]] : 0;

        if (current >= next) {
            num += current;
        } else {
            num -= current;
        }
    }

    return num;
}