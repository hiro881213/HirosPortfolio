import AnchorLink from 'react-anchor-link-smooth-scroll';

import { Reveal } from '../Common/Reveal';
import { getWorkLabels, workAnchorId } from './workLabels';

type Props = {
    pictUrl: string;
    // 作品番号（1 始まり）
    workNo: number;
};

// 固定ヘッダーに隠れないよう、その分ずらしてスクロールする
const HEADER_OFFSET = 80;

// 作品一覧のサムネイル。ホバーでタイトルを出し、クリックで詳細までスクロールする
export const WorkItems = ({ pictUrl, workNo }: Props) => {
    const { title, tool } = getWorkLabels(workNo);

    return (
        <Reveal variant='zoom' delay={((workNo - 1) % 3) * 90}>
            <AnchorLink href={`#${workAnchorId(workNo)}`} offset={HEADER_OFFSET} className='workThumb'>
                <figure>
                    <img src={pictUrl} alt={title} loading='lazy' />
                    <figcaption>
                        <span className='workThumb__title'>{title}</span>
                        <span className='workThumb__tool'>{tool}</span>
                    </figcaption>
                </figure>
            </AnchorLink>
        </Reveal>
    );
};
