import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { PageFlip } from 'page-flip';
import type { FlipSetting } from 'page-flip';

export type FlipBookButtonStyle = {
    wrapper: CSSProperties;
    next: CSSProperties;
};

type Props = {
    // 物語の逆順（最終ページが先頭）に並べたページ画像
    pages: string[];
    settings: FlipSetting;
    // 見開き表示で1ページ目を右側に置くため、奇数ページなら白紙を足す
    padToEven: boolean;
    className?: string;
    style?: CSSProperties;
    buttonStyle: FlipBookButtonStyle;
};

const createPage = (src: string | null): HTMLElement => {
    const page = document.createElement('div');
    page.className = 'page';
    if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = '';
        page.appendChild(img);
    }
    return page;
};

// ------------------------------------------------
// ページめくりコンポーネント
// ------------------------------------------------
// 最後のインデックス（= 1ページ目）から開始し、右開きの本として表示する。

export const FlipBook = ({ pages, settings, padToEven, className, style, buttonStyle }: Props) => {

    const containerRef = useRef<HTMLDivElement>(null);
    const flipRef = useRef<PageFlip | null>(null);

    useEffect(() => {

        const container = containerRef.current;
        if (!container || pages.length === 0) return undefined;

        const srcList = padToEven && pages.length % 2 === 1 ? [null, ...pages] : pages;

        // PageFlip は DOM を書き換えるため、React 管理外の要素を作って渡す
        const block = document.createElement('div');
        container.appendChild(block);

        const items = srcList.map(createPage);

        const flip = new PageFlip(block, { ...settings, startPage: items.length - 1 });
        flip.loadFromHTML(items);
        flipRef.current = flip;

        // 左矢印で次のページ、右矢印で前のページ（右開き）
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowLeft') flip.flipPrev();
            if (event.key === 'ArrowRight') flip.flipNext();
        };
        document.addEventListener('keydown', handleKeyDown, false);

        return () => {
            document.removeEventListener('keydown', handleKeyDown, false);
            flipRef.current = null;
            flip.destroy();
        };

    }, [pages, settings, padToEven]);

    // Next: 物語を先に進める / Prev: 戻る
    const handleNextButton = () => flipRef.current?.flipPrev();
    const handlePrevButton = () => flipRef.current?.flipNext();

    return (
        <>
            <div className={className} style={style} ref={containerRef} />
            <div style={buttonStyle.wrapper}>
                <button onClick={handleNextButton} style={buttonStyle.next}>⇦⇦Next</button>
                <button onClick={handlePrevButton}>Prev⇨⇨</button>
            </div>
        </>
    );

};
