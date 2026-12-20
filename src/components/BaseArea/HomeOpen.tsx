import { useState } from 'react';

import classes from './scss/HomeOpen.module.scss';

// 1回の訪問で一度だけ流す（トップに戻るたびに待たされないように）
const STORAGE_KEY = 'hiro-portfolio-opening-shown';

const hasShown = (): boolean => {
    try {
        return window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
        return false;
    }
};

const markShown = (): void => {
    try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
        // プライベートブラウズなどで保存できなくても表示には影響しない
    }
};

// 1文字ずつ下からせり上がる文字列
const RiseText = ({ text, offset }: { text: string; offset: number }) => (
    <span className={classes.line} aria-hidden='true'>
        {Array.from(text).map((char, index) => (
            <span
                key={index}
                className={classes.char}
                style={{ animationDelay: `${(offset + index) * 45}ms` }}
            >
                {char}
            </span>
        ))}
    </span>
);

// トップページのオープニング。タイトルが現れたあと幕が上がる。クリックで飛ばせる
export const HomeOpen = () => {
    const [visible, setVisible] = useState(() => !hasShown());
    const [skipping, setSkipping] = useState(false);

    if (!visible) return null;

    const finish = () => {
        markShown();
        setVisible(false);
    };

    return (
        <div
            className={`${classes.shutter} ${skipping ? classes.skip : ''}`}
            onClick={() => setSkipping(true)}
            onAnimationEnd={(event) => {
                // 幕そのもののアニメーションが終わったら消す（文字のアニメーションは無視）
                if (event.target === event.currentTarget) finish();
            }}
            role='presentation'
        >
            <div className={classes.title}>
                <RiseText text="HIRO'S" offset={0} />
                <RiseText text='PORTFOLIO' offset={6} />
                <span className={classes.bar} />
            </div>
            <span className={classes.hint}>クリックでスキップ</span>
        </div>
    );
};
