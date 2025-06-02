/**
 * グラフの動的な上下限を計算するユーティリティ関数
 */

interface DataPoint {
  [key: string]: any;
}

/**
 * データセットから最小値と最大値を取得
 */
export const getMinMaxValues = (data: DataPoint[], keys: string[]): { min: number; max: number } => {
  let min = Infinity;
  let max = -Infinity;
  
  data.forEach(item => {
    keys.forEach(key => {
      const value = item[key];
      if (typeof value === 'number') {
        min = Math.min(min, value);
        max = Math.max(max, value);
      }
    });
  });
  
  return { min: min === Infinity ? 0 : min, max: max === -Infinity ? 100 : max };
};

/**
 * 動的な上下限を計算
 * @param min データの最小値
 * @param max データの最大値
 * @param paddingPercent パディングの割合（デフォルト: 10%）
 * @param roundToNice きれいな数値に丸めるか（デフォルト: true）
 */
export const calculateDynamicDomain = (
  min: number, 
  max: number, 
  paddingPercent: number = 10,
  roundToNice: boolean = true
): [number, number] => {
  // データの範囲
  const range = max - min;
  
  // パディングを計算
  const padding = range * (paddingPercent / 100);
  
  // 基本的な上下限
  let lowerBound = Math.max(0, min - padding);
  let upperBound = max + padding;
  
  // きれいな数値に丸める
  if (roundToNice) {
    // 範囲に応じて丸める単位を決定
    let roundUnit: number;
    if (range <= 10) {
      roundUnit = 1;
    } else if (range <= 50) {
      roundUnit = 5;
    } else if (range <= 100) {
      roundUnit = 10;
    } else {
      roundUnit = 25;
    }
    
    // 下限を切り下げ、上限を切り上げ
    lowerBound = Math.floor(lowerBound / roundUnit) * roundUnit;
    upperBound = Math.ceil(upperBound / roundUnit) * roundUnit;
  }
  
  // 最小範囲を保証（差分が見やすくなるように）
  const minRange = max * 0.2; // 最大値の20%を最小範囲とする
  if (upperBound - lowerBound < minRange) {
    const center = (lowerBound + upperBound) / 2;
    lowerBound = Math.max(0, center - minRange / 2);
    upperBound = center + minRange / 2;
    
    // 再度きれいな数値に丸める
    if (roundToNice) {
      const roundUnit = minRange <= 10 ? 1 : minRange <= 50 ? 5 : 10;
      lowerBound = Math.floor(lowerBound / roundUnit) * roundUnit;
      upperBound = Math.ceil(upperBound / roundUnit) * roundUnit;
    }
  }
  
  return [lowerBound, upperBound];
};

/**
 * 稼働率用の動的ドメイン計算（0-100%の制約あり）
 */
export const calculateOccupancyDomain = (data: DataPoint[]): [number, number] => {
  const keys = ['current', 'previousDay', 'previousWeek'];
  const { min, max } = getMinMaxValues(data, keys);
  
  const [lowerBound, upperBound] = calculateDynamicDomain(min, max, 8, true);
  
  // 稼働率は0-100%の範囲内に制限
  return [
    Math.max(0, lowerBound),
    Math.min(100, upperBound)
  ];
};

/**
 * 回転率用の動的ドメイン計算
 */
export const calculateTurnoverDomain = (data: DataPoint[]): [number, number] => {
  const keys = ['current', 'previousDay', 'previousWeek'];
  const { min, max } = getMinMaxValues(data, keys);
  
  const [lowerBound, upperBound] = calculateDynamicDomain(min, max, 12, true);
  
  // 回転率は0以上の値のみ
  return [
    Math.max(0, lowerBound),
    upperBound
  ];
};

/**
 * Y軸のティック間隔を計算
 */
export const calculateTickInterval = (domain: [number, number]): number => {
  const range = domain[1] - domain[0];
  
  if (range <= 1) return 0.2;
  if (range <= 2) return 0.5;
  if (range <= 5) return 1;
  if (range <= 10) return 2;
  if (range <= 20) return 5;
  if (range <= 50) return 10;
  if (range <= 100) return 20;
  return 25;
};

/**
 * 適切なティック数を計算（重複を避けるため）
 */
export const calculateOptimalTickCount = (domain: [number, number], maxTicks: number = 6): number => {
  const range = domain[1] - domain[0];
  const interval = calculateTickInterval(domain);
  const idealTickCount = Math.ceil(range / interval) + 1;
  
  // 最大ティック数を超える場合は調整
  return Math.min(idealTickCount, maxTicks);
};