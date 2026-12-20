import { useMemo } from 'react';
import MediaQuery from 'react-responsive';
import { useSearchParams, Link } from 'react-router-dom';
import type { FlipSetting } from 'page-flip';

import { findScenario } from '../../data/scenarios';
import { SiteHeader } from '../Common/SiteHeader';
import { FlipBook } from './FlipBook';

import './styles.css';

// PCとスマホのページめくり設定
const commonSettings = {
    size: 'fixed',
    showCover: false,
    drawShadow: true,
    maxShadowOpacity: 0.5,
    flippingTime: 800,
} as const;

// PC は見開き。ヘッダーとボタンを含めて一画面に収まる大きさにしている
const pcSettings: FlipSetting = { ...commonSettings, width: 540, height: 630, usePortrait: false };
const smartSettings: FlipSetting = { ...commonSettings, width: 320, height: 317, usePortrait: true };

// ------------------------------------------------
// 脚本ページ（?story=<脚本番号>）
// ------------------------------------------------

export const ReadScenarioMain = () => {

    const [searchParams] = useSearchParams();
    const storyId = searchParams.get('story');

    // 物語の逆順に並べたページ画像
    // 同じ脚本のあいだは配列を使い回し、本の再生成を防ぐ
    const pages = useMemo(() => {
        const scenario = findScenario(storyId);
        return scenario ? scenario.loadPages().reverse() : [];
    }, [storyId]);

    return (
        <>
            <SiteHeader />
            <main className='readPage'>
                <div className='readPage__top w-container'>
                    <Link to='/script' className='readPage__back'>
                        <span aria-hidden='true'>←</span> 脚本一覧へ
                    </Link>
                    <MediaQuery query='(min-width: 768px)'>
                        <span className='readPage__hint'>ページの端をドラッグ、または ← → キーでもめくれます</span>
                    </MediaQuery>
                </div>

                <MediaQuery query='(min-width: 768px)'>
                    <FlipBook
                        pages={pages}
                        settings={pcSettings}
                        padToEven
                        className='magazine'
                        style={{ width: 1080, height: 630 }} />
                </MediaQuery>

                <MediaQuery query='(max-width: 767px)'>
                    <FlipBook
                        pages={pages}
                        settings={smartSettings}
                        padToEven={false}
                        className='magazine'
                        style={{ width: 320, height: 317 }} />
                </MediaQuery>
            </main>
        </>
    );
};
