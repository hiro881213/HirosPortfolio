import editMovie from '../../assets/about/editMovie.jpg';
import program from '../../assets/about/programming.jpg';
import record from '../../assets/about/recording.jpg';
import settingAudio from '../../assets/about/settingAudio.jpg';

// 4枚の写真を文字の形に切り抜き、4 秒ずつずらして切り替える
const BACK_IMAGES = [editMovie, program, record, settingAudio];

export const AboutBackImage = () => {
    return (
        <div className='aboutHero'>
            {BACK_IMAGES.map((image, index) => (
                <div
                    key={image}
                    className='bgImg'
                    aria-hidden={index > 0}
                    style={{
                        backgroundImage: `url(${image})`,
                        ...(index > 0 && { animationDelay: `${index * 4}s` }),
                    }}
                >
                    <h1>HIRO'S<br />VISION<br />SKILLS</h1>
                </div>
            ))}
            <a href='#career' className='aboutHero__scroll'>
                <span>SCROLL</span>
            </a>
        </div>
    );
};
