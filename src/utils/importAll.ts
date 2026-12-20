// ------------------------------------------------
// フォルダ内ファイル一括読み込み処理
// ------------------------------------------------
// require.context で集めたファイルを URL の配列にして返す。
// compare を渡すとファイル名（"./page1.jpg" など）で並べ替えてから読み込む。

export const importAll = (
    context: __WebpackModuleApi.RequireContext,
    compare?: (a: string, b: string) => number,
): string[] => {
    const keys = compare ? context.keys().slice().sort(compare) : context.keys();
    return keys.map((key) => context(key) as string);
};

// ファイル名に含まれる数字で比較する（page2 < page10）
export const byNumberInName = (a: string, b: string): number => {
    const toNumber = (name: string) => Number(name.replace(/[^0-9]/g, ''));
    return toNumber(a) - toNumber(b);
};
