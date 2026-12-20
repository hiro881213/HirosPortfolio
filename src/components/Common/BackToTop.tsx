import { useEffect, useState } from 'react';

import './scss/BackToTop.scss';

// 下までスクロールしたら右下に「上へ戻る」ボタンを出す
export const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 600);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <button
            type='button'
            className={`backToTop ${visible ? 'is-visible' : ''}`}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label='ページの先頭へ戻る'
            tabIndex={visible ? 0 : -1}
        >
            ↑
        </button>
    );
};
