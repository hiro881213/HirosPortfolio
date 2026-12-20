import MediaQuery from 'react-responsive';

import { HomeOpen } from './HomeOpen';
import { HomeParticles } from './HomeParticles';
import { SiteHeader } from '../Common/SiteHeader';
import { MenuList } from '../Menu/MenuList';
import './scss/BaseApp.scss';

export const BaseApp = () => {
    return (
        <div className='home'>
            <HomeOpen />
            {/* 背景のパーティクルは PC のみ（スマホでは重くなるため） */}
            <MediaQuery query='(min-width: 768px)'>
                <HomeParticles />
            </MediaQuery>
            <SiteHeader theme='dark' />
            <main className='home__main'>
                <MenuList />
            </main>
        </div>
    );
};
