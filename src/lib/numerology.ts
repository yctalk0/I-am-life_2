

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

export function calculateLifePathNumber(dob: string): number {
    const [year, month, day] = dob.split('-').map(Number);
    const daySum = reduceNumber(day);
    const monthSum = reduceNumber(month);
    const yearSum = reduceNumber(year);
    
    let totalSum = daySum + monthSum + yearSum;
    return reduceNumber(totalSum);
}

const nameNumberMap: {[key: string]: number} = {
    'A': 1, 'I': 1, 'J': 1, 'Q': 1, 'Y': 1,
    'B': 2, 'K': 2, 'R': 2,
    'C': 3, 'G': 3, 'L': 3, 'S': 3,
    'D': 4, 'M': 4, 'T': 4,
    'E': 5, 'H': 5, 'N': 5, 'X': 5,
    'U': 6, 'V': 6, 'W': 6,
    'O': 7, 'Z': 7,
    'F': 8, 'P': 8
};

export function calculateDestinyNumber(fullName: string): number {
    let sum = 0;
    fullName.toUpperCase().split('').forEach(char => {
        if (nameNumberMap[char]) {
            sum += nameNumberMap[char];
        }
    });
    return reduceNumber(sum);
}

    