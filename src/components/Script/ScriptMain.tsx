import MediaQuery from 'react-responsive';

import { SCENARIOS } from '../../data/scenarios';
import { PageHeader } from '../Common/PageHeader';
import { ScenarioCover } from './ScenarioCover';
import { ScriptList } from './ScriptList';

import classes from './scss/ScriptMain.module.scss';

export const ScriptMain = () => {
    return (
        <>
            <PageHeader />
            <MediaQuery query='(min-width: 768px)'>
                <main className={classes.mainClass}>
                    <label>脚本作品集</label>
                    <div className={classes.listScripts}>
                        <ScriptList />
                    </div>
                </main>
            </MediaQuery>
            <MediaQuery query='(max-width: 767px)'>
                <div className={classes.mainClass}>
                    <label>脚本作品集</label>
                    {SCENARIOS.map((scenario, index) => (
                        // 1枚おきに上下の余白を入れて間隔をあける
                        <div key={scenario.id} style={index % 2 === 0 ? { padding: '150px 0' } : undefined}>
                            <ScenarioCover scenario={scenario} className={classes.scriptImg} />
                        </div>
                    ))}
                </div>
            </MediaQuery>
        </>
    );
};
