import 'animate.css';
import { useAppearOnce } from '../../hooks/useAppearOnce';

type Props = {
    url: string;
};

// スキルのアイコン1つ分。画面に入ったら回転しながら表示する
export const AboutSkillArticle = ({ url }: Props) => {
    const { ref, inView } = useAppearOnce('-50px');

    return (
        <article ref={ref} className='skillPost'>
            {inView && (
                <figure className='animate__animated animate__rotateInDownLeft'>
                    <img src={url} alt='' />
                </figure>
            )}
        </article>
    );
};

// アイコンを横に並べる
export const SkillList = ({ urls }: { urls: string[] }) => {
    return (
        <div className='skill-container'>
            {urls.map((url, index) => (
                <AboutSkillArticle url={url} key={index} />
            ))}
        </div>
    );
};
