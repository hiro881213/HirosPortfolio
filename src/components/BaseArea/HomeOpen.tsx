import styled, { css, keyframes } from 'styled-components';
import classes from './scss/HomeOpen.module.scss';

// 文字が跳ねるアニメーション
const boundAnim = keyframes`
    0%,100% {top: 0;transform: scale(1);}
    30% {top: -25%;}
    50% {transform: scale(1);}
    90% {top: 0;transform: scale(1.2,0.8);}
`;

// n 文字目の横位置（em）。文字ごとに 0.1 秒ずつ遅らせて跳ねさせる
const LETTER_LEFTS = [-3.3, -1.5, 0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5];

const letterPositions = LETTER_LEFTS.map((left, index) => css`
    &:nth-child(${index + 1}) {
        left: ${left}em;
        animation: ${boundAnim} 0.8s ${index / 10}s infinite;
    }
`);

const Container = styled.div`
    position: relative;
    width: 100%;
    height: 150px;
    margin-top: 25vh;
`;

const Container2 = styled.div`
    position: relative;
    width: 100%;
    height: 150px;
    margin-left: -80px;
`;

const Bound = styled.p`
    span {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 50px;
        margin: auto;
        font-family: 'Montserrat Subrayada', sans-serif;
        font-size: 7em;
        font-weight: 600;
        color: #555;
        text-align: center;
        width: 400px;
        height: 10px;
        ${letterPositions}
    }
`;

const BoundText = ({ text }: { text: string }) => (
    <Bound>
        {Array.from(text).map((char, index) => (
            <span key={index}>{char}</span>
        ))}
    </Bound>
);

// PC版トップページのオープニング（シャッターが開く演出）
export const HomeOpen = () => {
    return (
        <div className={classes.shutter}>
            <Container>
                <BoundText text="HIRO's" />
            </Container>
            <Container2>
                <BoundText text='PORTFOLIO' />
            </Container2>
        </div>
    );
};
