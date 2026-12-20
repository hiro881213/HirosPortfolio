// ------------------------------------------------
// ルーティングの基準パス
// ------------------------------------------------
// ローカル開発時はルート直下、本番環境では /portfolio 配下で公開している。

export const getBaseUrl = (): string => {
    const { hostname } = new URL(window.location.href);
    return hostname.includes('localhost') ? '/' : '/portfolio';
};
