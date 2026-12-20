import { Link } from 'react-router-dom';

import { scenarioLink } from '../../data/scenarios';
import type { Scenario } from '../../data/scenarios';

type Props = {
    scenario: Scenario;
};

// 脚本の表紙。クリックで脚本ページを開く
export const ScenarioCover = ({ scenario }: Props) => {
    return (
        <Link to={scenarioLink(scenario.id)} className='scenarioCover'>
            <figure className='scenarioCover__book'>
                <img src={scenario.cover} alt={`脚本 ${scenario.id} の表紙`} loading='lazy' />
            </figure>
            <span className='scenarioCover__caption'>
                <span className='scenarioCover__no'>No.{scenario.id.padStart(2, '0')}</span>
                <span className='scenarioCover__read'>読む <span aria-hidden='true'>→</span></span>
            </span>
        </Link>
    );
};
