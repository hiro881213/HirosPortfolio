import myCareerLabel from '../../assets/textLabels/myCareerLabel.json';
import { Reveal } from '../Common/Reveal';

type Props = {
    id: number;
};

// myCareerLabel.json から "<項目名><id>" のラベルを取り出す（無ければ空文字）
const getLabel = (name: string, id: number): string => {
    const labels: Record<string, string> = myCareerLabel;
    return labels[`${name}${id}`] ?? '';
};

// "A/B/C" 形式の文字列をチップの一覧にする
const Chips = ({ label, text }: { label: string; text: string }) => {
    if (!text) return null;
    return (
        <div className='careerCard__chips'>
            <span className='careerCard__chipLabel'>{label}</span>
            <div>
                {text.split('/').map((item) => item.trim()).filter(Boolean).map((item) => (
                    <span key={item} className='chip'>{item}</span>
                ))}
            </div>
        </div>
    );
};

// 職務経歴1件分。年表の点と線に沿ってカードで表示する
export const AboutMyCareer = ({ id }: Props) => {
    return (
        <Reveal variant='left' className='careerItem'>
            <article className='careerCard'>
                <p className='careerCard__system'>{getLabel('sysName', id)}</p>
                <h3 className='careerCard__title'>{getLabel('title', id)}</h3>
                <p className='careerCard__desc'>{getLabel('first', id)}</p>
                <p className='careerCard__scale'>{getLabel('second', id)}</p>
                <Chips label='技術' text={getLabel('third', id)} />
                <Chips label='担当' text={getLabel('fourth', id)} />
                <Chips label='管理' text={getLabel('fives', id)} />
            </article>
        </Reveal>
    );
};
