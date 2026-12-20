import './scss/LofoInf.scss';

type Props = {
    // 1: ヘッダー用ロゴ / 2: トップページのタイトル用ロゴ
    type: 1 | 2;
};

export const LogoInf = ({ type }: Props) => {
    return (
        <div className='container'>
            <div className={`infinity${type}`}></div>
        </div>
    );
};
