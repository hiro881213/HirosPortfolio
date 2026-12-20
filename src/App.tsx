import { Routes, Route } from 'react-router-dom';

import './App.scss';

import { AboutMain } from './components/About/AboutMain';
import { BaseApp } from './components/BaseArea/BaseApp';
import { WorkMain } from './components/Works/WorkMain';
import { ScriptMain } from './components/Script/ScriptMain';
import { ReadScenarioMain } from './components/ReadScenario/ReadScenarioMain';

const NotFoundPage = () => <p>Not Found</p>;

export const App = () => {
    return (
        <Routes>
            <Route path='/' element={<BaseApp />} />
            <Route path='about' element={<AboutMain />} />
            <Route path='work' element={<WorkMain />} />
            <Route path='script' element={<ScriptMain />} />
            <Route path='detailScenario' element={<ReadScenarioMain />} />
            <Route path='*' element={<NotFoundPage />} />
        </Routes>
    );
};

export default App;
