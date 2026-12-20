import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// ページを移動したときに画面の一番上へ戻す
export const useScrollToTop = (): void => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
};
