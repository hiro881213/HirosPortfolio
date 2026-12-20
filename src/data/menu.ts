import program from '../assets/img/ProgramImage.jpg';
import script from '../assets/img/ScriptImage.jpg';
import graphic from '../assets/img/GraphicImage.jpg';

export type MenuEntry = {
    label: string;
    url: string;
    image: string;
};

// トップページのメニュー（PC・スマホ共通）
export const MENU_ENTRIES: MenuEntry[] = [
    { label: 'About', url: './about', image: program },
    { label: 'graphic', url: './work', image: graphic },
    { label: 'Scenario', url: './script', image: script },
];
