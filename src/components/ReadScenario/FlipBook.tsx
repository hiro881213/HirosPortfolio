import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { PageFlip } from 'page-flip';
import type { FlipSetting } from 'page-flip';

type Props = {
    // 物語の逆順（最終ページが先頭）に並べたページ画像
    pages: string[];
    settings: FlipSetting;
    // 見開き表示で1ページ目を右側に置くため、奇数ページなら白紙を足す
    padToEven: boolean;
    className?: string;
    style?: CSSProperties;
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

export const FlipBook = ({ pages, settings, padToEven, className, style }: Props) => {

    const containerRef = useRef<HTMLDivElement>(null);
    const flipRef = useRef<PageFlip | null>(null);
    // 開いているページの表示（「1–2」など）と全ページ数
    const [position, setPosition] = useState({ label: '', total: 0 });

    useEffect(() => {

        const container = containerRef.current;
        if (!container || pages.length === 0) return undefined;

        const srcList = padToEven && pages.length % 2 === 1 ? [null, ...pages] : pages;

        // PageFlip は DOM を書き換えるため、React 管理外の要素を作って渡す
        const block = document.createElement('div');
        container.appendChild(block);

        const items = srcList.map(createPage);
        const total = items.length;

        const flip = new PageFlip(block, { ...settings, startPage: total - 1 });
        flip.loadFromHTML(items);
        flipRef.current = flip;

        // インデックスは逆順なので、物語のページ番号に直す。
        // 見開きではインデックスが左ページを指すので、右ページ（若い番号）から並べる
        const spread = !settings.usePortrait;
        const update = (index: number) => {
            const first = Math.min(total - index - (spread ? 1 : 0), pages.length);
            const second = Math.min(first + 1, pages.length);
            const label = spread && second > first ? `${first}–${second}` : `${first}`;
            setPosition({ label, total: pages.length });
        };
        update(flip.getCurrentPageIndex());
        flip.on('flip', (event) => update(Number(event.data)));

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
            <div className='flipControls'>
                <button type='button' className='pillButton primary' onClick={handleNextButton}>
                    <span aria-hidden='true'>←</span> 次へ
                </button>
                <span className='flipControls__page' aria-live='polite'>
                    {position.total > 0 && `${position.label} / ${position.total}`}
                </span>
                <button type='button' className='pillButton' onClick={handlePrevButton}>
                    前へ <span aria-hidden='true'>→</span>
                </button>
            </div>
        </>
    );

};
