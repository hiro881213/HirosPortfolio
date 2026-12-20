import { useMemo } from 'react';

import { useScrollToTop } from '../../hooks/useScrollToTop';
import { importAll } from '../../utils/importAll';
import { PageHeader } from '../Common/PageHeader';
import { AboutBackImage } from './AboutBackImage';
import { SkillList } from './AboutSkillArticle';
import { AboutMyCareer } from './AboutMyCareer';
import oracleLogo from '../../assets/about/oracleLogo.png';
import mySQLLogo from '../../assets/about/mysqlLogo.jpg';
import githubLogo from '../../assets/about/githubLogo.jpg';
import recording from '../../assets/about/recording.jpg';
import scenario from '../../assets/about/scenario.jpg';

import './scss/About.scss';

// myCareerLabel.json に登録している経歴の番号
const CAREER_IDS = [1, 2, 3, 4, 5, 6, 7];

// フォルダ内のアイコン画像をまとめて読み込む（require.context は jest で使えないため描画時に呼ぶ）
const loadSkillIcons = () => ({
    front: importAll(require.context('../../assets/about/front', true, /\.(jpg)$/)),
    back: importAll(require.context('../../assets/about/back', true, /\.(jpg)$/)),
    infrastructure: importAll(require.context('../../assets/about/infrastructure', true, /\.(jpg)$/)),
    creativeSoft: importAll(require.context('../../assets/about/creativeSoft', true, /\.(jpg)$/)),
});

export const AboutMain = () => {

    useScrollToTop();

    const icons = useMemo(loadSkillIcons, []);

    return (
        <>
            <PageHeader className='workContainer w-container' />
            <main>
                <section>
                    <AboutBackImage />
                </section>

                <section className='careerAreaColor'>
                    <div className='w-container careerArea'>
                        <h2>My Career</h2>
                        <ul>
                            <li style={{ paddingBottom: '60px' }}>2014年4月よりメーカー系SEのフルスタックエンジニアとしてDXを目的としたシステム開発に従事</li>
                            {CAREER_IDS.map((id) => (
                                <li key={id}><AboutMyCareer id={id} /></li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className='skillAreaColor'>
                    <div className='skillArea w-container'>
                        <h2>Programming Skills</h2>
                        <h3>Frontend</h3>
                        <SkillList urls={icons.front} />

                        <h3>Backend</h3>
                        <SkillList urls={icons.back} />

                        <h3>Database</h3>
                        <SkillList urls={[oracleLogo, mySQLLogo]} />

                        <h3>Infrastructure</h3>
                        <SkillList urls={icons.infrastructure} />

                        <h3>Other</h3>
                        <SkillList urls={[githubLogo]} />
                    </div>
                </section>

                <section className='w-container'>
                    <div className='creativeArea'>
                        <h2>Creative Skills</h2>

                        <h3>Software</h3>
                        <SkillList urls={icons.creativeSoft} />

                        <h3>Other</h3>
                        <SkillList urls={[recording, scenario]} />
                    </div>
                </section>
            </main>
        </>
    );
};
