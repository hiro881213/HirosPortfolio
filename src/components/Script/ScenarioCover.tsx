import { Link } from 'react-router-dom';

import { scenarioLink } from '../../data/scenarios';
import type { Scenario } from '../../data/scenarios';

type Props = {
    scenario: Scenario;
    className?: string;
};

// 脚本の表紙。クリックで脚本ページを開く
export const ScenarioCover = ({ scenario, className }: Props) => {
    return (
        <Link to={scenarioLink(scenario.id)}>
            <img src={scenario.cover} alt={`scenario${scenario.id}`} className={className} />
        </Link>
    );
};
