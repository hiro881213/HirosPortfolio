type Props = {
    // 見出しの上に小さく出す英字
    eyebrow: string;
    title: string;
};

// 各ページ共通のセクション見出し
export const SectionTitle = ({ eyebrow, title }: Props) => (
    <div className='sectionTitle'>
        <span className='eyebrow'>{eyebrow}</span>
        <h2>{title}</h2>
    </div>
);
