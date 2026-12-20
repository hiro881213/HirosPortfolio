import type { ReactNode } from 'react';

import { useAppearOnce } from '../../hooks/useAppearOnce';

type Props = {
    children: ReactNode;
    // 表示を遅らせる時間（ミリ秒）。並んだ要素を順に出すときに使う
    delay?: number;
    variant?: 'up' | 'zoom' | 'left';
    className?: string;
};

// 画面に入ったら一度だけふわっと表示する
export const Reveal = ({ children, delay = 0, variant = 'up', className = '' }: Props) => {
    const { ref, inView } = useAppearOnce('-40px');

    return (
        <div
            ref={ref}
            className={`reveal reveal--${variant} ${inView ? 'is-visible' : ''} ${className}`}
            style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
            {children}
        </div>
    );
};
