// 型定義の無いライブラリの型

declare module 'react-anchor-link-smooth-scroll' {
    interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
        href: string;
        offset?: (() => number) | number;
    }

    export default class AnchorLink extends React.Component<Props> {}
}

declare module 'page-flip' {
    export interface FlipSetting {
        width: number;
        height: number;
        size?: 'fixed' | 'stretch';
        usePortrait?: boolean;
        showCover?: boolean;
        drawShadow?: boolean;
        maxShadowOpacity?: number;
        flippingTime?: number;
        startPage?: number;
    }

    export class PageFlip {
        constructor(element: HTMLElement, setting: FlipSetting);
        loadFromHTML(items: HTMLElement[]): void;
        flipNext(): void;
        flipPrev(): void;
        getCurrentPageIndex(): number;
        on(eventName: 'flip', callback: (event: { data: number | string }) => void): PageFlip;
        destroy(): void;
    }
}
