import { getBaseUrl } from '../../utils/url';
import { LogoInf } from './LogoInf';

type Props = {
    className?: string;
};

// 各ページ上部の、トップへ戻るロゴ付きヘッダー
export const PageHeader = ({ className = 'w-container' }: Props) => {
    return (
        <header className={className}>
            <a href={getBaseUrl()}>
                <LogoInf type={1} />
            </a>
        </header>
    );
};
