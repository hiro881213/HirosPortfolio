import MediaQuery from 'react-responsive';
import './scss/MenuList.scss';

import { PcMenu } from './PcMenu';
import { MenuItems } from './MenuItem';
import { Profile } from './Profile';
import { TitleItem } from './TitleItem';
import { Reveal } from '../Common/Reveal';

export const MenuList = () => {
    return (
        <>
            <MediaQuery query='(max-width: 767px)'>
                <div className='spMenu w-container'>
                    <TitleItem />
                    <Reveal>
                        <Profile />
                    </Reveal>
                    <p className='spMenu__heading'>MENU</p>
                    <MenuItems wrap={(card, index) => <Reveal key={index} delay={index * 80}>{card}</Reveal>} />
                </div>
            </MediaQuery>

            <MediaQuery query='(min-width: 768px)'>
                <PcMenu />
            </MediaQuery>
        </>
    );
};
