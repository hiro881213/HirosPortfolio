import 'animate.css';

import { useAppearOnce } from '../../hooks/useAppearOnce';
import { getWorkLabels, workAnchorId } from './workLabels';

type Props = {
    pictUrl: string;
    // 作品番号（1 始まり）
    workNo: number;
};

// 作品の詳細（タイトル・使用ツール・画像・説明）
export const WorkDetail = ({ pictUrl, workNo }: Props) => {
    const { ref, inView } = useAppearOnce();
    const { title, message, tool } = getWorkLabels(workNo);

    return (
        <article ref={ref} id={workAnchorId(workNo)} className='w-container'>
            {inView && (
                <div className='animate__animated animate__zoomIn'>
                    <div className='titleDiv'><span>{title}</span></div>
                    <div className='memoDiv'>Maked By <span style={{ fontWeight: 'bold' }}>{tool}</span></div>
                    <figure>
                        <img src={pictUrl} alt={title} />
                    </figure>
                    <div className='memoDiv'>
                        <span>{message}</span>
                    </div>
                </div>
            )}
        </article>
    );
};
