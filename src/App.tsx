import { Routes, Route, Link } from 'react-router-dom';

import './App.scss';

import { AboutMain } from './components/About/AboutMain';
import { BaseApp } from './components/BaseArea/BaseApp';
import { WorkMain } from './components/Works/WorkMain';
import { ScriptMain } from './components/Script/ScriptMain';
import { ReadScenarioMain } from './components/ReadScenario/ReadScenarioMain';
import { SiteHeader } from './components/Common/SiteHeader';
import { BackToTop } from './components/Common/BackToTop';
import { useScrollToTop } from './hooks/useScrollToTop';

export const App = () => {

  // ページを移動したら先頭から表示する
  useScrollToTop();

  return (
    <>
      <Routes>
        <Route path='/' element={<BaseApp />}></Route>
        <Route path='about' element={<AboutMain />} ></Route>
        <Route path='work' element={<WorkMain />} ></Route>
        <Route path='script' element={<ScriptMain />} ></Route>
        <Route path='detailScenario' element={<ReadScenarioMain />} ></Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <BackToTop />
    </>
  );

};

const NotFoundPage = () => {
  return (
    <>
      <SiteHeader />
      <main className='notFound'>
        <p className='notFound__code'>404</p>
        <p>Not Found</p>
        <Link to='/' className='pillButton primary'>トップへ戻る</Link>
      </main>
    </>
  );
};

export default App;
