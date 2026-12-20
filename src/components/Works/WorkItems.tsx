import AnchorLink from 'react-anchor-link-smooth-scroll';
import 'animate.css';

import { useAppearOnce } from '../../hooks/useAppearOnce';
import { getWorkLabels, workAnchorId } from './workLabels';

type Props = {
    pictUrl: string;
    // 作品番号（1 始まり）
    workNo: number;
};

// 作品一覧のサムネイル。クリックで詳細までスクロールする
export const WorkItems = ({ pictUrl, workNo }: Props) => {
    const { ref, inView } = useAppearOnce();
    const { title } = getWorkLabels(workNo);

    return (
        <article ref={ref} className='graphic'>
            {inView && (
                <div className='animate__animated animate__rotateInDownLeft'>
                    <AnchorLink href={`#${workAnchorId(workNo)}`}>
                        <figure>
                            <img src={pictUrl} alt={title} />
                            <span><h2>{title}</h2></span>
                        </figure>
                    </AnchorLink>
                </div>
            )}
        </article>
    );
};
