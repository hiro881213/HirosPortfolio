import React, { useEffect, useMemo, useRef } from "react";
import MediaQuery from "react-responsive";

import { useLocation, Link } from 'react-router-dom';
import { PageFlip } from "page-flip";

import "./styles.css";

// ------------------------------------------------
// ページめくりコンポーネント
// ------------------------------------------------
// pages は物語の逆順（最終ページが先頭）で渡す。
// 最後のインデックス（= 1ページ目）から開始し、右開きの本として表示する。

const FlipBook = ({ pages, settings, padToEven, className, style, buttonStyle }) => {

    const containerRef = useRef(null);
    const flipRef = useRef(null);

    useEffect(() => {

        const container = containerRef.current;
        if (!container || pages.length === 0) return undefined;

        // 見開き表示で1ページ目を右側に置くため、奇数ページなら末尾側に白紙を足す
        const srcList = padToEven && pages.length % 2 === 1 ? [null, ...pages] : pages;

        // PageFlip は DOM を書き換えるため、React 管理外の要素を作って渡す
        const block = document.createElement("div");
        container.appendChild(block);

        const items = srcList.map((src) => {
            const page = document.createElement("div");
            page.className = "page";
            if (src) {
                const img = document.createElement("img");
                img.src = src;
                img.alt = "";
                page.appendChild(img);
            }
            return page;
        });

        const flip = new PageFlip(block, {
            ...settings,
            startPage: items.length - 1,
        });
        flip.loadFromHTML(items);
        flipRef.current = flip;

        // 左矢印で次のページ、右矢印で前のページ（右開き）
        const handleKeyDown = (event) => {
            if (event.key === "ArrowLeft") flip.flipPrev();
            if (event.key === "ArrowRight") flip.flipNext();
        };
        document.addEventListener("keydown", handleKeyDown, false);

        return () => {
            document.removeEventListener("keydown", handleKeyDown, false);
            flipRef.current = null;
            flip.destroy();
        };

    }, [pages, settings, padToEven]);

    // Next: 物語を先に進める / Prev: 戻る
    const handleNextButton = () => flipRef.current?.flipPrev();
    const handlePrevButton = () => flipRef.current?.flipNext();

    return (
        <>
            <div className={className} style={style} ref={containerRef} />
            <div style={buttonStyle.wrapper}>
                <button onClick={handleNextButton} style={buttonStyle.next}>⇦⇦Next</button>
                <button onClick={handlePrevButton}>Prev⇨⇨</button>
            </div>
        </>
    );

};

// PCとスマホのページめくり設定
const pcSettings = {
    width: 600,
    height: 700,
    size: "fixed",
    usePortrait: false,
    showCover: false,
    drawShadow: true,
    maxShadowOpacity: 0.5,
    flippingTime: 800,
};

const smartSettings = {
    width: 300,
    height: 297,
    size: "fixed",
    usePortrait: true,
    showCover: false,
    drawShadow: true,
    maxShadowOpacity: 0.5,
    flippingTime: 800,
};

const pcButtonStyle = { wrapper: { textAlign: 'center' }, next: {} };
const smartButtonStyle = { wrapper: { textAlign: 'center', marginTop: "100px" }, next: { marginRight: "140px" } };

// ------------------------------------------------
// ファイル名切り出し処理
// ------------------------------------------------

const filterData = (str, target) => {

    const arr = str.split('.')

    let count = 0;
    let x = -1;

    arr.forEach((val) => {

        if (val.indexOf(target) > -1 && x === -1) {
            x = count;
        } else {
            count++;
        }

    });

    return arr[x];

}

// ------------------------------------------------
// ページ読み込み処理
// ------------------------------------------------

export const ReadScenarioMain = () => {

    // GETパラメータを取得する
    const params = new URLSearchParams(useLocation().search);
    const target = params.get('story')

    // -----------------------------------------------
    // フォルダ内ファイル取得処理
    // -----------------------------------------------

    const importAll = (r)  => {
        return r.keys().map(r);
    };

    // -----------------------------------------------
    // フォルダ内ファイルインポート処理
    // -----------------------------------------------

    function componentWillMount() {

        let lstImages = [];

        if (target === '1') {

            lstImages = importAll(require.context('../../assets/scenario/scenario1/', true, /\.(jpg)$/));

        } else if (target === '2') {

            lstImages = importAll(require.context('../../assets/scenario/scenario2/', true, /\.(jpg)$/));

        } else if (target === '3') {

            lstImages = importAll(require.context('../../assets/scenario/scenario3/', true, /\.(jpg)$/));
        }

        return lstImages;

    }
    // -----------------------------------------------

    // 脚本データを取得する（物語の逆順に並べる）
    // useMemo で同じ脚本のあいだは配列を使い回し、本の再生成を防ぐ
    const pages = useMemo(() => {
        return componentWillMount().slice().sort((a, b) => {
            return filterData(b, "page").replace(/[^0-9]/g, '') - filterData(a, "page").replace(/[^0-9]/g, '');
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [target]);

    return (
        <>
            <MediaQuery query = '(min-width: 768px)'>
                <FlipBook
                    pages={pages}
                    settings={pcSettings}
                    padToEven
                    className="magazine"
                    style={{ width: 1200, height: 700 }}
                    buttonStyle={pcButtonStyle} />
            </MediaQuery>

            <MediaQuery query = '(max-width: 767px)'>
                <div style = {{marginTop: "100px", textAlign: "center"}}>
                    <FlipBook
                        pages={pages}
                        settings={smartSettings}
                        padToEven={false}
                        className="magazine"
                        style={{ width: 300, height: 297 }}
                        buttonStyle={smartButtonStyle} />
                </div>
            </MediaQuery>

            <div className="button">
                <Link to = '../script'>
                    <button>Go Back</button>
                </Link>
            </div>

        </>
    );
};
