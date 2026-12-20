import graphicData from '../../assets/textLabels/textlabelMenu.json';

// textlabelMenu.json から作品番号ごとのラベルを取り出す（無ければ空文字）
const labels: Record<string, string> = graphicData;

export const getWorkLabels = (workNo: number) => ({
    title: labels[`graphicTitle${workNo}`] ?? '',
    message: labels[`graphicMessage${workNo}`] ?? '',
    tool: labels[`makeessage${workNo}`] ?? '',
});

// 作品詳細へのアンカー ID
export const workAnchorId = (workNo: number) => `work${workNo}`;
