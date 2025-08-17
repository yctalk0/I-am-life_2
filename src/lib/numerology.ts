

function reduceNumber(num: number): number {
    // In Chaldean numerology, 9 is kept apart. But in many modern interpretations, it's included in the reduction.
    // The existing code seems to be a blend. Let's stick to a simple reduction for now, as it's most common.
    // Master numbers 11, 22, 33 are usually Pythagorean, but we'll keep the check.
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

// Chaldean Name Number calculation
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

export function calculateDestinyNumber(name: string): number {
    let sum = 0;
    name.toUpperCase().split('').forEach(char => {
        if (chaldeanNameMap[char]) {
            sum += chaldeanNameMap[char];
        }
    });
    return reduceNumber(sum);
}

export function calculateLifePathNumber(dob: string): number {
    // Expects dob in "DD/MM/YYYY" or "YYYY-MM-DD" format. It handles both.
    const parts = dob.includes('-') ? dob.split('-').reverse() : dob.split('/');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
    
    const daySum = reduceNumber(day);
    const monthSum = reduceNumber(month);
    const yearSum = reduceNumber(year);
    
    let totalSum = daySum + monthSum + yearSum;
    return reduceNumber(totalSum);
}

// Generate predictions based on numerology numbers
export function getPredictions(destinyNumber: number, lifePathNumber: number) {
    const predictions = {
        Health: (destinyNumber * 9 + lifePathNumber * 5) % 100,
        Energy: (lifePathNumber * 12 + destinyNumber * 3) % 100,
        Money: (destinyNumber * 11 + lifePathNumber * 7) % 100,
        Love: (lifePathNumber * 10 + destinyNumber * 6) % 100,
        Emotions: (destinyNumber * 4 + lifePathNumber * 8) % 100,
        Intuition: (lifePathNumber * 11 + destinyNumber * 4) % 100,
        Mind: (destinyNumber * 5 + lifePathNumber * 9) % 100,
        Job: (lifePathNumber * 8 + destinyNumber * 7) % 100,
        Creativity: (destinyNumber * 7 + lifePathNumber * 6) % 100
    };

    const luckyNumbers = [
        reduceNumber(destinyNumber),
        reduceNumber(lifePathNumber),
        reduceNumber(destinyNumber + lifePathNumber)
    ].filter((v, i, a) => a.indexOf(v) === i); // Unique numbers

    const colors = ["Deep Purple", "Royal Blue", "Gold", "Emerald Green", "Silver", "Ruby Red", "Orange", "Magenta", "White"];
    const luckyColors = [
        colors[destinyNumber % 9],
        colors[lifePathNumber % 9],
        colors[(destinyNumber + lifePathNumber) % 9]
    ].filter((v, i, a) => a.indexOf(v) === i); // Unique colors
    
    return { predictions, luckyNumbers, luckyColors };
}
