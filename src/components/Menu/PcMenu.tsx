import { useEffect, useRef } from 'react';

import { PcProfile } from './Profile';
import { TitleItem } from './TitleItem';
import { MenuItems } from './MenuItem';

// 1枚あたりの横幅。ホイール1回でちょうど1枚分ずつ横にスクロールさせる
const CARD_WIDTH = 570;

export const PcMenu = () => {

    const screenRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const screen = screenRef.current;
        if (!screen) return undefined;

        const handleWheel = (ev: WheelEvent) => {
            ev.preventDefault();
            if (ev.deltaY === 0) return;

            const target = screen.scrollLeft + Math.sign(ev.deltaY) * CARD_WIDTH;
            const snap = ev.deltaY > 0 ? Math.floor : Math.ceil;
            screen.scrollLeft = snap(target / CARD_WIDTH) * CARD_WIDTH;
        };

        // preventDefault するため passive: false で登録する
        screen.addEventListener('wheel', handleWheel, { passive: false });
        return () => screen.removeEventListener('wheel', handleWheel);
    }, []);

    return (
        <div ref={screenRef} className='posts-container'>
            <article className='post'>
                <h2>Road Of Contents Creator</h2>
                <PcProfile />
            </article>

            <article>
                <TitleItem />
            </article>
            <MenuItems />
        </div>
    );
};
