

function reduceNumber(num: number): number {
    if (num === 11 || num === 22 || num === 33) {
        return num;
    }
    let sum = 0;
    String(num).split('').forEach(digit => {
        sum += parseInt(digit, 10);
    });
    if (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        return reduceNumber(sum);
    }
    return sum;
}

const chaldeanNameMap: {[key: string]: number} = {
    'A': 1, 'I': 1, 'J': 1, 'Q': 1, 'Y': 1,
    'B': 2, 'K': 2, 'R': 2,
    'C': 3, 'G': 3, 'L': 3, 'S': 3,
    'D': 4, 'M': 4, 'T': 4,
    'E': 5, 'H': 5, 'N': 5, 'X': 5,
    'U': 6, 'V': 6, 'W': 6,
    'O': 7, 'Z': 7,
    'F': 8, 'P': 8
};

export function calculateNameNumber(name: string): number {
    let sum = 0;
    name.toUpperCase().split('').forEach(char => {
        if (chaldeanNameMap[char]) {
            sum += chaldeanNameMap[char];
        }
    });
    return reduceNumber(sum);
}

export function calculateMoolank(dob: string): number {
    const day = parseInt(dob.split(/[\/-]/)[0], 10);
    return reduceNumber(day);
}

export function calculateBhagyank(dob: string): number {
    const parts = dob.split(/[\/-]/);
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
    
    const totalSum = reduceNumber(day) + reduceNumber(month) + reduceNumber(year);
    return reduceNumber(totalSum);
}

const getTodaysNumbers = () => {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const dayNumber = reduceNumber(day);
    const destinyNumber = reduceNumber(day + month + year);
    
    return { dayNumber, destinyNumber };
}

const getCompatibility = (userNumber: number, todayNumber: number) => {
    const friendly = {
        1: [2, 3, 9], 2: [1, 5], 3: [1, 2, 9], 4: [5, 6, 7], 5: [1, 4, 6], 6: [4, 5, 7, 8], 7: [4, 6], 8: [6], 9: [1, 2, 3]
    };
    const opposing = {
        1: [6, 8], 2: [8, 9], 3: [5, 6], 4: [1, 2, 8, 9], 5: [2, 3, 9], 6: [1, 3], 7: [1, 2, 8, 9], 8: [1, 2, 4], 9: [2, 4, 5, 7]
    };

    if (userNumber === todayNumber) return 2; // Strong positive
    if (friendly[userNumber]?.includes(todayNumber)) return 1; // Supportive
    if (opposing[userNumber]?.includes(todayNumber)) return -1; // Restrictive
    return 0; // Neutral
}

export function getPredictions(firstName: string, dob: string) {
    const moolank = calculateMoolank(dob);
    const bhagyank = calculateBhagyank(dob);
    const nameNumber = calculateNameNumber(firstName);
    
    const { dayNumber, destinyNumber } = getTodaysNumbers();

    const compatibilityWithDay = getCompatibility(moolank, dayNumber);
    const compatibilityWithDestiny = getCompatibility(bhagyank, destinyNumber);

    const calculatePercentage = (base: number, comp1: number, comp2: number, factor1: number, factor2: number) => {
        let score = base + (comp1 * factor1) + (comp2 * factor2);
        return Math.max(0, Math.min(100, Math.round(score)));
    }

    const predictions = {
        Health: calculatePercentage(70, compatibilityWithDay, compatibilityWithDestiny, 10, 5),
        Energy: calculatePercentage(60, compatibilityWithDay, compatibilityWithDestiny, -15, -5),
        Money: calculatePercentage(65, compatibilityWithDay, compatibilityWithDestiny, 5, 10),
        Love: calculatePercentage(75, compatibilityWithDay, compatibilityWithDestiny, 8, 4),
        Emotions: calculatePercentage(55, compatibilityWithDay, compatibilityWithDestiny, -10, 5),
        Intuition: calculatePercentage(60, compatibilityWithDay, compatibilityWithDestiny, 3, 12),
        Mind: calculatePercentage(50, compatibilityWithDay, compatibilityWithDestiny, -5, -10),
        Job: calculatePercentage(65, compatibilityWithDay, compatibilityWithDestiny, 7, 7),
        Creativity: calculatePercentage(50, compatibilityWithDay, compatibilityWithDestiny, 10, -5)
    };

    const friendlyNumbers = { 1:[1,2,3,4,5,7,9], 2:[1,2,3,4,5,6], 3:[1,2,3,5,6,9], 4:[1,2,4,5,6,7,8], 5:[1,2,4,5,6], 6:[2,4,5,6,8], 7:[4,5,6,7], 8:[4,6,8], 9:[1,3,9] };
    const baseLucky = [moolank, bhagyank, nameNumber].filter((v,i,a) => a.indexOf(v)===i);
    const luckyNumbers = [...baseLucky, ...friendlyNumbers[moolank]].slice(0,3).sort();

    const colors = ["Gold", "Silver", "Yellow", "Blue-Gray", "Light Blue", "Pink", "Indigo", "Dark Blue", "Crimson Red"];
    const luckyColors = [
        colors[moolank-1],
        colors[bhagyank-1],
        colors[nameNumber-1]
    ].filter((v, i, a) => a.indexOf(v) === i);

    return { predictions, luckyNumbers, luckyColors };
}
