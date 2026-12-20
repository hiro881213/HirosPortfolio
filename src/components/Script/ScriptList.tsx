import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

import { SCENARIOS } from '../../data/scenarios';
import { ScenarioCover } from './ScenarioCover';
import classes from './scss/ScriptList.module.scss';

// どの画面幅でも1枚ずつ表示する
const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 1 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 1 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

// PC 向けの脚本一覧（カルーセル）
export const ScriptList = () => {
    return (
        <Carousel responsive={responsive}>
            {SCENARIOS.map((scenario) => (
                <div key={scenario.id}>
                    <ScenarioCover scenario={scenario} className={classes.scriptImg} />
                </div>
            ))}
        </Carousel>
    );
};
