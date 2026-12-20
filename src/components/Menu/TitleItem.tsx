import { LogoInf } from '../Common/LogoInf';

// ∞ロゴの上にサイト名を重ねたタイトル
export const TitleItem = () => {
    return (
        <div className='titleItem'>
            <div className='titleItem__logo'>
                <LogoInf type={2} />
            </div>
            <h1 className='titleItem__text'>HIRO'S<br />PORTFOLIO</h1>
        </div>
    );
};
