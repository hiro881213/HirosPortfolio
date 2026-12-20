import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

import { MENU_ENTRIES } from '../../data/menu';
import type { MenuEntry } from '../../data/menu';

type Props = MenuEntry & {
    index: number;
};

// メニューのカード。写真の上にページ名を重ね、ホバーで写真が少し寄る
export const MenuItem = ({ label, caption, url, image, index }: Props) => {
    return (
        <Link to={url} className='menuCard'>
            <figure className='menuCard__figure'>
                <img src={image} alt='' />
            </figure>
            <span className='menuCard__body'>
                <span className='menuCard__no'>{String(index + 1).padStart(2, '0')}</span>
                <span className='menuCard__label'>{label}</span>
                <span className='menuCard__caption'>
                    {caption}
                    <span className='menuCard__arrow' aria-hidden='true'>→</span>
                </span>
            </span>
        </Link>
    );
};

// メニュー項目をまとめて並べる。wrap で1枚ずつ包める（スマホの表示アニメーション用）
export const MenuItems = ({ wrap }: { wrap?: (node: ReactElement, index: number) => ReactElement }) => {
    return (
        <>
            {MENU_ENTRIES.map((entry, index) => {
                const card = <MenuItem key={entry.url} {...entry} index={index} />;
                return wrap ? wrap(card, index) : card;
            })}
        </>
    );
};
