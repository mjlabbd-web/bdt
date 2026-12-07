import { WinGoMode, WinGoResult } from '../types/platform';

export const MODE_DURATION_SECONDS: Record<WinGoMode, number> = {
  [WinGoMode.SEC_30]: 30,
  [WinGoMode.MIN_1]: 60,
  [WinGoMode.MIN_3]: 180,
  [WinGoMode.MIN_5]: 300,
};

export const MODE_LABELS: Record<WinGoMode, string> = {
  [WinGoMode.SEC_30]: 'WinGo 30Sec',
  [WinGoMode.MIN_1]: 'WinGo 1Min',
  [WinGoMode.MIN_3]: 'WinGo 3Min',
  [WinGoMode.MIN_5]: 'WinGo 5Min',
};

export function getColorsForNumber(num: number): ('green' | 'red' | 'violet')[] {
  if (num === 0) return ['red', 'violet'];
  if (num === 5) return ['green', 'violet'];
  if ([1, 3, 7, 9].includes(num)) return ['green'];
  return ['red'];
}

export function getSizeForNumber(num: number): 'Big' | 'Small' {
  return num >= 5 ? 'Big' : 'Small';
}

export function getPeriodId(mode: WinGoMode, offset = 0): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const modeCode =
    mode === WinGoMode.SEC_30
      ? '10'
      : mode === WinGoMode.MIN_1
      ? '20'
      : mode === WinGoMode.MIN_3
      ? '30'
      : '40';
  const duration = MODE_DURATION_SECONDS[mode];
  const secondsToday = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const slot = Math.floor(secondsToday / duration) + offset + 51800;
  return `${datePart}${modeCode}${String(slot).padStart(7, '0')}`;
}

export function getRemainingSeconds(mode: WinGoMode): number {
  const now = new Date();
  const duration = MODE_DURATION_SECONDS[mode];
  const secondsToday = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const rem = duration - (secondsToday % duration);
  return rem === 0 ? duration : rem;
}

export function createInitialHistory(mode: WinGoMode): WinGoResult[] {
  const seedNumbers = [2, 1, 6, 9, 2, 0, 7, 4, 5, 8, 3, 1, 9, 0, 6];
  return seedNumbers.map((num, idx) => ({
    period: getPeriodId(mode, -(idx + 1)),
    number: num,
    size: getSizeForNumber(num),
    colors: getColorsForNumber(num),
    timestamp: new Date(Date.now() - (idx + 1) * MODE_DURATION_SECONDS[mode] * 1000).toLocaleTimeString(),
  }));
}

export function simulateDrawResult(period: string): WinGoResult {
  const num = Math.floor(Math.random() * 10);
  return {
    period,
    number: num,
    size: getSizeForNumber(num),
    colors: getColorsForNumber(num),
    timestamp: new Date().toLocaleTimeString(),
  };
}

export function evaluateSelectionWin(selection: string, result: WinGoResult): number {
  if (selection === 'Green') {
    if (result.number === 5) return 1.5;
    if (result.colors.includes('green')) return 2;
    return 0;
  }
  if (selection === 'Red') {
    if (result.number === 0) return 1.5;
    if (result.colors.includes('red')) return 2;
    return 0;
  }
  if (selection === 'Violet') {
    return result.colors.includes('violet') ? 4.5 : 0;
  }
  if (selection === 'Big') {
    return result.size === 'Big' ? 2 : 0;
  }
  if (selection === 'Small') {
    return result.size === 'Small' ? 2 : 0;
  }
  const numGuess = Number(selection);
  if (!Number.isNaN(numGuess) && numGuess === result.number) {
    return 9;
  }
  return 0;
}
