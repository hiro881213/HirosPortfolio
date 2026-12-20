import { SCENARIOS } from '../../data/scenarios';
import { Reveal } from '../Common/Reveal';
import { ScenarioCover } from './ScenarioCover';

// 脚本の表紙を並べる（PC は横並び、スマホは縦並び）
export const ScriptList = () => {
    return (
        <div className='scenarioGrid'>
            {SCENARIOS.map((scenario, index) => (
                <Reveal key={scenario.id} delay={index * 120}>
                    <ScenarioCover scenario={scenario} />
                </Reveal>
            ))}
        </div>
    );
};
