import { useMemo } from 'react';

import { useScrollToTop } from '../../hooks/useScrollToTop';
import { importAll } from '../../utils/importAll';
import { PageHeader } from '../Common/PageHeader';
import { WorkItems } from './WorkItems';
import { WorkDetail } from './WorkDetail';

import './scss/work.scss';

// graphics フォルダ内の画像を全て読み込む（require.context は jest で使えないため描画時に呼ぶ）
const loadGraphics = () => importAll(require.context('../../assets/graphics', true, /\.(jpg)$/));

export const WorkMain = () => {

    useScrollToTop();

    const images = useMemo(loadGraphics, []);

    return (
        <>
            <PageHeader className='workContainer w-container' />

            <div className='workTitle'>
                <h1>Works</h1>
            </div>

            <section className='graphics'>
                <div className='graphicsContainer w-container'>
                    {images.map((image, index) => (
                        <WorkItems pictUrl={image} workNo={index + 1} key={image} />
                    ))}
                </div>
            </section>
            <section className='workDetail'>
                <div className='workTitle titleSpace'>
                    <h1>Detail Works</h1>
                </div>
                <div>
                    {images.map((image, index) => (
                        <WorkDetail pictUrl={image} workNo={index + 1} key={image} />
                    ))}
                </div>
            </section>
        </>
    );
};
