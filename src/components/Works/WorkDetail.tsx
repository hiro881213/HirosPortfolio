import { Reveal } from '../Common/Reveal';
import { getWorkLabels, workAnchorId } from './workLabels';

type Props = {
    pictUrl: string;
    // 作品番号（1 始まり）
    workNo: number;
};

// 作品の詳細（画像と、タイトル・使用ツール・説明）。PC では左右交互に並べる
export const WorkDetail = ({ pictUrl, workNo }: Props) => {
    const { title, message, tool } = getWorkLabels(workNo);

    return (
        <article id={workAnchorId(workNo)} className={`workDetailItem ${workNo % 2 === 0 ? 'is-reverse' : ''}`}>
            <Reveal variant='zoom' className='workDetailItem__image'>
                <figure>
                    <img src={pictUrl} alt={title} loading='lazy' />
                </figure>
            </Reveal>
            <Reveal delay={120} className='workDetailItem__text'>
                <span className='workDetailItem__no'>{String(workNo).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p className='workDetailItem__tool'>Made with <span className='chip'>{tool}</span></p>
                <p className='workDetailItem__message'>{message}</p>
            </Reveal>
        </article>
    );
};
