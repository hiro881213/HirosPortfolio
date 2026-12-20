import 'animate.css';
import myCareerLabel from '../../assets/textLabels/myCareerLabel.json';
import { useAppearOnce } from '../../hooks/useAppearOnce';

type Props = {
    id: number;
};

// myCareerLabel.json から "<項目名><id>" のラベルを取り出す（無ければ空文字）
const getLabel = (name: string, id: number): string => {
    const labels: Record<string, string> = myCareerLabel;
    return labels[`${name}${id}`] ?? '';
};

// 職務経歴1件分。画面に入ったら左から表示する
export const AboutMyCareer = ({ id }: Props) => {
    const { ref, inView } = useAppearOnce('-50px');

    return (
        <div ref={ref} className='wrap'>
            {inView && (
                <div className='animate__animated animate__lightSpeedInLeft'>
                    <div className='title'><h3>{getLabel('sysName', id)}</h3></div>
                    <div>
                        <p>{getLabel('title', id)}</p>
                        <p>{getLabel('first', id)}</p>
                        <p>{getLabel('second', id)}</p>
                        <br />
                        <p>{getLabel('third', id)}</p>
                        <p>{getLabel('fourth', id)}</p>
                        <p>{getLabel('fives', id)}</p>
                    </div>
                </div>
            )}
        </div>
    );
};
