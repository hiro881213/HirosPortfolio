import MediaQuery from 'react-responsive';

import { HomeOpen } from './HomeOpen';
import { HomeParticles } from './HomeParticles';
import { HeaderData } from '../HeaderArea/HeaderData';
import { MenuList } from '../Menu/MenuList';
import './scss/BaseApp.scss';

const HomeContent = () => (
    <>
        <header>
            <HeaderData />
        </header>
        <section className='menuList'>
            <div className='w-container' style={{ height: '100%' }}>
                <MenuList />
            </div>
        </section>
    </>
);

export const BaseApp = () => {
    return (
        <>
            {/* スマートフォン向け画面レイアウト */}
            <MediaQuery query='(max-width: 767px)'>
                <div className='all'>
                    <HomeContent />
                </div>
            </MediaQuery>

            {/* PC向け画面レイアウト：オープニングと背景パーティクル付き */}
            <MediaQuery query='(min-width: 768px)'>
                <HomeOpen />
                <HomeParticles />
                <HomeContent />
            </MediaQuery>
        </>
    );
};
