import { importAll, byNumberInName } from '../utils/importAll';

import cover1 from '../assets/scenario/scenario1/page1.jpg';
import cover2 from '../assets/scenario/scenario2/page1.jpg';
import cover3 from '../assets/scenario/scenario3/page1.jpg';

export type Scenario = {
    id: string;
    cover: string;
    // 物語順に並んだページ画像を返す（require.context は jest で使えないため遅延評価にしている）
    loadPages: () => string[];
};

// require.context の引数はビルド時に解決されるため、脚本ごとにリテラルで書く必要がある
export const SCENARIOS: Scenario[] = [
    {
        id: '1',
        cover: cover1,
        loadPages: () => importAll(require.context('../assets/scenario/scenario1/', true, /\.(jpg)$/), byNumberInName),
    },
    {
        id: '2',
        cover: cover2,
        loadPages: () => importAll(require.context('../assets/scenario/scenario2/', true, /\.(jpg)$/), byNumberInName),
    },
    {
        id: '3',
        cover: cover3,
        loadPages: () => importAll(require.context('../assets/scenario/scenario3/', true, /\.(jpg)$/), byNumberInName),
    },
];

export const findScenario = (id: string | null): Scenario | undefined => {
    return SCENARIOS.find((scenario) => scenario.id === id);
};

// 脚本ページへのリンク（現在のページからの相対パス）
export const scenarioLink = (id: string): string => `../detailScenario?story=${id}`;
