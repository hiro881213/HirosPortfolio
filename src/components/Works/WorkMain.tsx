import { useMemo } from 'react';

import { importAll } from '../../utils/importAll';
import { SiteHeader } from '../Common/SiteHeader';
import { SectionTitle } from '../Common/SectionTitle';
import { WorkItems } from './WorkItems';
import { WorkDetail } from './WorkDetail';

import './scss/work.scss';

// graphics フォルダ内の画像を全て読み込む（require.context は jest で使えないため描画時に呼ぶ）
const loadGraphics = () => importAll(require.context('../../assets/graphics', true, /\.(jpg)$/));

export const WorkMain = () => {

    const images = useMemo(loadGraphics, []);

    return (
        <>
            <SiteHeader />
            <main className='works'>
                <section className='works__section'>
                    <div className='w-container'>
                        <SectionTitle eyebrow='GRAPHIC WORKS' title='Works' />
                        <p className='works__lead'>写真をクリックすると、下の詳細までスクロールします。</p>
                        <div className='workGrid'>
                            {images.map((image, index) => (
                                <WorkItems pictUrl={image} workNo={index + 1} key={image} />
                            ))}
                        </div>
                    </div>
                </section>
                <section className='works__section works__section--detail'>
                    <div className='w-container'>
                        <SectionTitle eyebrow='DETAIL' title='Detail Works' />
                        {images.map((image, index) => (
                            <WorkDetail pictUrl={image} workNo={index + 1} key={image} />
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
};
