import { Reveal } from '../Common/Reveal';

// スキルのアイコンを並べる。画面に入ったら1つずつ順に表示する
export const SkillList = ({ urls }: { urls: string[] }) => {
    return (
        <div className='skillGrid'>
            {urls.map((url, index) => (
                <Reveal key={index} variant='zoom' delay={index * 60}>
                    <figure className='skillTile'>
                        <img src={url} alt='' loading='lazy' />
                    </figure>
                </Reveal>
            ))}
        </div>
    );
};
