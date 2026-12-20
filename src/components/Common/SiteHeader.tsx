import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { MENU_ENTRIES } from '../../data/menu';
import './scss/SiteHeader.scss';

type Props = {
    // 暗い背景のページでは dark にする
    theme?: 'light' | 'dark';
};

// 全ページ共通のヘッダー。ロゴでトップへ、右側のリンクで各ページへ移動できる
export const SiteHeader = ({ theme = 'light' }: Props) => {
    // 少しスクロールしたら背景と影を付けて、本文と区別しやすくする
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 8);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`siteHeader siteHeader--${theme} ${scrolled ? 'is-scrolled' : ''}`}>
            <div className='siteHeader__inner w-container'>
                <Link to='/' className='siteHeader__logo' aria-label="HIRO'S PORTFOLIO トップへ">
                    <span className='siteLogo' aria-hidden='true' />
                    <span className='siteHeader__name'>HIRO'S PORTFOLIO</span>
                </Link>
                <nav aria-label='メインメニュー'>
                    <ul className='siteHeader__nav'>
                        {MENU_ENTRIES.map((entry) => (
                            <li key={entry.url}>
                                <NavLink to={entry.url}>{entry.label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};
