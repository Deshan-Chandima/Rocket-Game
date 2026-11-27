// Medium-Level Space Math / Reactor Calibration Puzzle Generator
// Guarantees an integer missing value `?` in [0..9] for snappy 0-9 keypad & keyboard input.

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const LEVEL_1_TEMPLATES = [
  () => {
    const a = randInt(3, 8);
    const x = randInt(2, 9);
    const b = randInt(4, 18);
    const c = a * x + b;
    return {
      expression: `${a} × ? + ${b} = ${c}`,
      solution: x,
      category: 'PLASMA RATIO'
    };
  },
  () => {
    const a = randInt(4, 9);
    const x = randInt(2, 9);
    const maxB = Math.min(18, a * x - 2);
    const b = randInt(3, Math.max(3, maxB));
    const c = a * x - b;
    return {
      expression: `${a} × ? − ${b} = ${c}`,
      solution: x,
      category: 'THRUSTER BALANCE'
    };
  },
  () => {
    const x = randInt(2, 9);
    const q = randInt(3, 9);
    const dividend = x * q;
    const b = randInt(3, 15);
    const c = q + b;
    return {
      expression: `${dividend} ÷ ? + ${b} = ${c}`,
      solution: x,
      category: 'FUEL INJECTOR'
    };
  },
  () => {
    const a = randInt(3, 7);
    const x = randInt(2, 9);
    const c = randInt(6, 24);
    const start = c + a * x;
    return {
      expression: `${start} − (${a} × ?) = ${c}`,
      solution: x,
      category: 'ORBITAL VECTOR'
    };
  }
];

const LEVEL_2_TEMPLATES = [
  () => {
    const x = randInt(1, 9);
    const a = randInt(4, 12);
    const b = randInt(3, 7);
    const c = (x + a) * b;
    return {
      expression: `(? + ${a}) × ${b} = ${c}`,
      solution: x,
      category: 'ASTEROID TRAJECTORY'
    };
  },
  () => {
    const x = randInt(2, 9);
    const q = randInt(4, 12);
    const dividend = x * q;
    const b = randInt(7, 22);
    const c = q + b;
    return {
      expression: `(${dividend} ÷ ?) + ${b} = ${c}`,
      solution: x,
      category: 'SHIELD HARMONICS'
    };
  },
  () => {
    const a = randInt(6, 12);
    const x = randInt(3, 9);
    const maxB = Math.min(35, a * x - 4);
    const b = randInt(11, Math.max(11, maxB));
    const c = a * x - b;
    return {
      expression: `(${a} × ?) − ${b} = ${c}`,
      solution: x,
      category: 'REACTOR PRESSURE'
    };
  },
  () => {
    const c = randInt(3, 6);
    const x = randInt(2, 9);
    const a = randInt(7, 9);
    const b = randInt(7, 9);
    const leftProd = a * b; // 49..81
    const rightProd = c * x; // 6..54
    if (leftProd <= rightProd + 2) {
      // Safe fallback to addition form
      const res = leftProd + rightProd;
      return {
        expression: `(${a} × ${b}) + (${c} × ?) = ${res}`,
        solution: x,
        category: 'CORE SYNCHRONIZER'
      };
    }
    const res = leftProd - rightProd;
    return {
      expression: `(${a} × ${b}) − (${c} × ?) = ${res}`,
      solution: x,
      category: 'CORE SYNCHRONIZER'
    };
  }
];

const LEVEL_3_TEMPLATES = [
  () => {
    const x = randInt(2, 9);
    const b = randInt(8, 36);
    const c = x * x + b;
    return {
      expression: `?² + ${b} = ${c}`,
      solution: x,
      category: 'WARP CONSTANT'
    };
  },
  () => {
    const a = randInt(4, 9);
    const x = randInt(2, 9);
    const b = randInt(5, 14);
    const c = a * (x + b);
    return {
      expression: `${a} × (? + ${b}) = ${c}`,
      solution: x,
      category: 'HYPER-DRIVE FLUX'
    };
  },
  () => {
    const x = randInt(3, 9);
    const maxB = Math.min(18, x * x - 3);
    const b = randInt(2, Math.max(2, maxB));
    const a = randInt(2, 4);
    const c = (x * x - b) * a;
    return {
      expression: `(?² − ${b}) × ${a} = ${c}`,
      solution: x,
      category: 'SINGULARITY MATRIX'
    };
  },
  () => {
    const x = randInt(2, 9);
    const q = randInt(3, 9);
    const dividend = x * q;
    const a = randInt(3, 7);
    const b = randInt(4, 8);
    const c = q + a * b;
    return {
      expression: `(${dividend} ÷ ?) + (${a} × ${b}) = ${c}`,
      solution: x,
      category: 'QUANTUM IGNITION'
    };
  }
];

/**
 * Generates a randomized medium-level space math equation for the given sector level (1-3).
 * @param {number} level - Sector level (1, 2, or 3)
 * @param {string} [previousExpression] - Avoid repeating the immediately preceding puzzle
 * @returns {{ expression: string, solution: number, category: string, level: number }}
 */
export function generateMathPuzzle(level = 1, previousExpression = '') {
  const templates =
    level === 3
      ? LEVEL_3_TEMPLATES
      : level === 2
      ? LEVEL_2_TEMPLATES
      : LEVEL_1_TEMPLATES;

  let puzzle = null;
  for (let attempt = 0; attempt < 8; attempt++) {
    const pick = templates[randInt(0, templates.length - 1)];
    const candidate = pick();
    if (candidate.expression !== previousExpression) {
      puzzle = candidate;
      break;
    }
    puzzle = candidate;
  }

  return {
    ...puzzle,
    level
  };
}
