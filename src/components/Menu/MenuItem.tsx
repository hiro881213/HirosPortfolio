import { Link } from 'react-router-dom';

import { MENU_ENTRIES } from '../../data/menu';
import type { MenuEntry } from '../../data/menu';

export const MenuItem = ({ label, url, image }: MenuEntry) => {
    return (
        <article className='post'>
            <Link to={url}>
                <span><h2>{label}</h2></span>

                <figure>
                    <img src={image} alt={label} />
                </figure>
            </Link>
        </article>
    );
};

// メニュー項目をまとめて並べる
export const MenuItems = () => {
    return (
        <>
            {MENU_ENTRIES.map((entry) => (
                <MenuItem key={entry.url} {...entry} />
            ))}
        </>
    );
};
