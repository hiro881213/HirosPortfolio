import { SiteHeader } from '../Common/SiteHeader';
import { SectionTitle } from '../Common/SectionTitle';
import { ScriptList } from './ScriptList';

import './scss/Script.scss';

export const ScriptMain = () => {
    return (
        <>
            <SiteHeader />
            <main className='scriptPage'>
                {/* 背景の縦書きタイトル（飾り） */}
                <span className='scriptPage__vertical' aria-hidden='true'>脚本作品集</span>
                <div className='w-container'>
                    <SectionTitle eyebrow='SCENARIO' title='脚本作品集' />
                    <p className='scriptPage__lead'>表紙をクリックすると、本のようにページをめくって読めます。</p>
                    <ScriptList />
                </div>
            </main>
        </>
    );
};
