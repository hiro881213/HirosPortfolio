import { useCallback, useEffect, useRef, useState } from 'react';

import { Profile } from './Profile';
import { TitleItem } from './TitleItem';
import { MenuItems } from './MenuItem';

// ホイール1回で1枚ずつ動かす。トラックパッドの連続入力で何枚も飛ばないよう少し待つ
const WHEEL_LOCK_MS = 550;

// パネルを左端（余白の内側）に合わせたときのスクロール位置
const panelPositions = (track: HTMLDivElement): number[] => {
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    return (Array.from(track.children) as HTMLElement[]).map((panel) => panel.offsetLeft - pad);
};

// 今いちばん左に見えているパネルの番号
const currentIndex = (track: HTMLDivElement): number => {
    const positions = panelPositions(track);
    let best = 0;
    positions.forEach((pos, index) => {
        if (Math.abs(pos - track.scrollLeft) < Math.abs(positions[best] - track.scrollLeft)) best = index;
    });
    return best;
};

// PC版トップページ：横に並んだパネルをホイール・矢印キー・ボタンで移動する
export const PcMenu = () => {

    const trackRef = useRef<HTMLDivElement>(null);
    const lockRef = useRef(false);
    const [progress, setProgress] = useState(0);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    const go = useCallback((direction: 1 | -1) => {
        const track = trackRef.current;
        if (!track) return;
        const positions = panelPositions(track);
        const next = Math.min(positions.length - 1, Math.max(0, currentIndex(track) + direction));
        track.scrollTo({ left: positions[next], behavior: 'smooth' });
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;

        const handleWheel = (ev: WheelEvent) => {
            // 横スクロール（トラックパッドの横スワイプ）はそのまま任せる
            if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
            ev.preventDefault();
            if (lockRef.current || Math.abs(ev.deltaY) < 4) return;
            lockRef.current = true;
            go(ev.deltaY > 0 ? 1 : -1);
            window.setTimeout(() => { lockRef.current = false; }, WHEEL_LOCK_MS);
        };

        const handleKey = (ev: KeyboardEvent) => {
            if (ev.key === 'ArrowRight') go(1);
            if (ev.key === 'ArrowLeft') go(-1);
        };

        const handleScroll = () => {
            const max = track.scrollWidth - track.clientWidth;
            setProgress(max > 0 ? track.scrollLeft / max : 0);
            setAtStart(track.scrollLeft < 4);
            setAtEnd(track.scrollLeft > max - 4);
        };

        // preventDefault するため passive: false で登録する
        track.addEventListener('wheel', handleWheel, { passive: false });
        track.addEventListener('scroll', handleScroll, { passive: true });
        document.addEventListener('keydown', handleKey);
        handleScroll();
        return () => {
            track.removeEventListener('wheel', handleWheel);
            track.removeEventListener('scroll', handleScroll);
            document.removeEventListener('keydown', handleKey);
        };
    }, [go]);

    return (
        <div className='pcMenu'>
            <div ref={trackRef} className='pcMenu__track'>
                <section className='pcMenu__panel pcMenu__panel--profile'>
                    <Profile />
                </section>
                <section className='pcMenu__panel pcMenu__panel--title'>
                    <TitleItem />
                </section>
                <MenuItems wrap={(card, index) => (
                    <section key={index} className='pcMenu__panel pcMenu__panel--card'>{card}</section>
                )} />
            </div>

            <div className='pcMenu__controls w-container'>
                <button type='button' className='pcMenu__arrow' onClick={() => go(-1)} disabled={atStart} aria-label='前へ'>←</button>
                <div className='pcMenu__progress' aria-hidden='true'>
                    <span style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }} />
                </div>
                <button type='button' className='pcMenu__arrow' onClick={() => go(1)} disabled={atEnd} aria-label='次へ'>→</button>
                <span className='pcMenu__hint'>スクロール / ← → キーで移動</span>
            </div>
        </div>
    );
};
