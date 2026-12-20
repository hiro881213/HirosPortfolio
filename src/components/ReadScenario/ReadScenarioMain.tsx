import { useMemo } from 'react';
import MediaQuery from 'react-responsive';
import { useSearchParams, Link } from 'react-router-dom';
import type { FlipSetting } from 'page-flip';

import { findScenario } from '../../data/scenarios';
import { FlipBook } from './FlipBook';
import type { FlipBookButtonStyle } from './FlipBook';

import './styles.css';

// PCとスマホのページめくり設定
const commonSettings = {
    size: 'fixed',
    showCover: false,
    drawShadow: true,
    maxShadowOpacity: 0.5,
    flippingTime: 800,
} as const;

const pcSettings: FlipSetting = { ...commonSettings, width: 600, height: 700, usePortrait: false };
const smartSettings: FlipSetting = { ...commonSettings, width: 300, height: 297, usePortrait: true };

const pcButtonStyle: FlipBookButtonStyle = { wrapper: { textAlign: 'center' }, next: {} };
const smartButtonStyle: FlipBookButtonStyle = { wrapper: { textAlign: 'center', marginTop: '100px' }, next: { marginRight: '140px' } };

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
            <MediaQuery query='(min-width: 768px)'>
                <FlipBook
                    pages={pages}
                    settings={pcSettings}
                    padToEven
                    className='magazine'
                    style={{ width: 1200, height: 700 }}
                    buttonStyle={pcButtonStyle} />
            </MediaQuery>

            <MediaQuery query='(max-width: 767px)'>
                <div style={{ marginTop: '100px', textAlign: 'center' }}>
                    <FlipBook
                        pages={pages}
                        settings={smartSettings}
                        padToEven={false}
                        className='magazine'
                        style={{ width: 300, height: 297 }}
                        buttonStyle={smartButtonStyle} />
                </div>
            </MediaQuery>

            <div className='button'>
                <Link to='../script'>
                    <button>Go Back</button>
                </Link>
            </div>
        </>
    );
};
