import MediaQuery from 'react-responsive';
import './scss/MenuList.scss';

import { PcMenu } from './PcMenu';
import { MenuItems } from './MenuItem';
import { SmartProfile } from './Profile';

export const MenuList = () => {
    return (
        <>
            <MediaQuery query='(max-width: 767px)'>
                <div className='posts-container'>
                    <article className='post'>
                        <h2>Road Of Contents Creator</h2>
                        <SmartProfile />
                    </article>
                    <MenuItems />
                </div>
            </MediaQuery>

            <MediaQuery query='(min-width: 768px)'>
                <PcMenu />
            </MediaQuery>
        </>
    );
};
