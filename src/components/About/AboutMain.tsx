import { useMemo } from 'react';
import type { ReactNode } from 'react';

import { importAll } from '../../utils/importAll';
import { SiteHeader } from '../Common/SiteHeader';
import { SectionTitle } from '../Common/SectionTitle';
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

const SkillGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className='skillGroup'>
        <h3>{title}</h3>
        {children}
    </div>
);

export const AboutMain = () => {

    const icons = useMemo(loadSkillIcons, []);

    return (
        <>
            <SiteHeader />
            <main className='about'>
                <section>
                    <AboutBackImage />
                </section>

                <section id='career' className='aboutSection aboutSection--career'>
                    <div className='w-container'>
                        <SectionTitle eyebrow='CAREER' title='My Career' />
                        <p className='careerLead'>2014年4月よりメーカー系SEのフルスタックエンジニアとしてDXを目的としたシステム開発に従事</p>
                        <div className='careerTimeline'>
                            {CAREER_IDS.map((id) => (
                                <AboutMyCareer key={id} id={id} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className='aboutSection aboutSection--skill'>
                    <div className='w-container'>
                        <SectionTitle eyebrow='PROGRAMMING' title='Programming Skills' />
                        <SkillGroup title='Frontend'><SkillList urls={icons.front} /></SkillGroup>
                        <SkillGroup title='Backend'><SkillList urls={icons.back} /></SkillGroup>
                        <SkillGroup title='Database'><SkillList urls={[oracleLogo, mySQLLogo]} /></SkillGroup>
                        <SkillGroup title='Infrastructure'><SkillList urls={icons.infrastructure} /></SkillGroup>
                        <SkillGroup title='Other'><SkillList urls={[githubLogo]} /></SkillGroup>
                    </div>
                </section>

                <section className='aboutSection aboutSection--creative'>
                    <div className='w-container'>
                        <SectionTitle eyebrow='CREATIVE' title='Creative Skills' />
                        <SkillGroup title='Software'><SkillList urls={icons.creativeSoft} /></SkillGroup>
                        <SkillGroup title='Other'><SkillList urls={[recording, scenario]} /></SkillGroup>
                    </div>
                </section>
            </main>
        </>
    );
};
