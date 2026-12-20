import MediaQuery from 'react-responsive';

import { getBaseUrl } from '../../utils/url';
import { LogoInf } from '../Common/LogoInf';

import './scss/HeaderArea.scss';

export const HeaderData = () => {
    return (
        <div className='container w-container'>
            <a href={getBaseUrl()}>
                <LogoInf type={1} />
                {/* スマホではロゴの下にタイトルを出す */}
                <MediaQuery query='(max-width: 767px)'>
                    <h1 className='headerTitle'>HIRO'S<br />PORTFOLIO</h1>
                </MediaQuery>
            </a>
        </div>
    );
};
