// プロフィール（PC・スマホ共通）

const PROFILE_ITEMS = [
    ['Name', 'F.T.Hiro'],
    ['Degree', 'Master of Engineering'],
    ['Career', 'System Engineer In SIer Company'],
    ['Position', 'PM & Full Stack Engineer'],
];

const OTHER_SKILLS = ['Scenario writing', 'Video Production', 'Video Editing'];

export const Profile = () => {
    return (
        <div className='profile'>
            <p className='profile__eyebrow'>PROFILE</p>
            <h2 className='profile__title'>Road Of Contents Creator</h2>
            <dl className='profile__list'>
                {PROFILE_ITEMS.map(([label, value]) => (
                    <div key={label} className='profile__row'>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
                <div className='profile__row'>
                    <dt>Other Skill</dt>
                    <dd className='profile__skills'>
                        {OTHER_SKILLS.map((skill) => (
                            <span key={skill} className='profile__skill'>{skill}</span>
                        ))}
                    </dd>
                </div>
            </dl>
        </div>
    );
};
