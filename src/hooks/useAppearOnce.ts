import { useInView } from 'react-intersection-observer';

// 要素が画面に入ったら一度だけ true になる（表示アニメーション用）
// rootMargin: 画面端からどれだけ入り込んだら表示するか（'-50px' なら 50px 入ったら）
export const useAppearOnce = (rootMargin = '0px') => {
    return useInView({ rootMargin, triggerOnce: true });
};
