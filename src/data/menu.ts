import program from '../assets/img/ProgramImage.jpg';
import script from '../assets/img/ScriptImage.jpg';
import graphic from '../assets/img/GraphicImage.jpg';

export type MenuEntry = {
    label: string;
    // ひとこと説明（トップページのカードに表示）
    caption: string;
    url: string;
    image: string;
};

// トップページのメニューとヘッダーのリンク（PC・スマホ共通）
export const MENU_ENTRIES: MenuEntry[] = [
    { label: 'About', caption: '経歴とスキル', url: '/about', image: program },
    { label: 'Works', caption: 'グラフィック作品', url: '/work', image: graphic },
    { label: 'Scenario', caption: '脚本作品集', url: '/script', image: script },
];
