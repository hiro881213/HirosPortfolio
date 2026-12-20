import { Fragment } from 'react';

// プロフィール表示（PC は1行ずつ、スマホは項目名と内容を分けて表示する）

const indent = { paddingLeft: '20px' };

const OTHER_SKILLS = ['Scenario writing', 'Video Production', 'Video Editing'];

const OtherSkills = () => (
    <>
        <h3>Other Skill:</h3>
        {OTHER_SKILLS.map((skill) => (
            <h3 key={skill} style={indent}>{skill}</h3>
        ))}
    </>
);

export const PcProfile = () => {
    return (
        <>
            <h3>Name: F.T.Hiro</h3>
            <h3>Degree: Master of Engineering</h3>
            <h3>Career: System Engineer In SIer Company</h3>
            <h3>Position: PM & Full Stack Engineer</h3>
            <OtherSkills />
        </>
    );
};

export const SmartProfile = () => {
    const items = [
        ['Name:', 'F.T.Hiro'],
        ['Degree:', 'Master of Engineering'],
        ['Career:', 'System Engineer In SIer Company'],
        ['Position:', 'Full Stack'],
    ];

    return (
        <>
            {items.map(([label, value]) => (
                <Fragment key={label}>
                    <h3>{label}</h3>
                    <h3 style={indent}>{value}</h3>
                </Fragment>
            ))}
            <OtherSkills />
        </>
    );
};
