import { useMemo } from 'react';
import Particles from 'react-tsparticles';

import classes from './scss/Particle.module.scss';
import particlesParams1 from '../../assets/particles-default.json';
import particlesParams2 from '../../assets/particles-default2.json';
import particlesParams3 from '../../assets/particles-default3.json';

const PARTICLE_PRESETS = [particlesParams1, particlesParams2, particlesParams3];

// 背景のパーティクル。表示のたびに3種類からランダムに選ぶ
export const HomeParticles = () => {
    // 再描画でパターンが変わらないよう、最初の表示時に一度だけ選ぶ
    const options = useMemo(
        () => PARTICLE_PRESETS[Math.floor(Math.random() * PARTICLE_PRESETS.length)],
        [],
    );

    return <Particles className={classes.Particle} options={options as object} />;
};
