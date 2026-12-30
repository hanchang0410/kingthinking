# 킹띵킹 아이디어 보드

광고 캠페인 발상을 돕는 마인드맵 보드. 3D 이모지, 그림, 배경을 마음대로 꾸밀 수 있습니다. 설치나 서버 없이 파일만으로 움직입니다.

## GitHub Pages로 공개하기
1. GitHub에서 **공개(Public)** 저장소를 만듭니다. 이름이 주소가 됩니다. 예: `kingthinking`
2. **Add file → Upload files**에 이 폴더 안의 모든 파일과 `data` 폴더를 끌어다 놓고 **Commit changes**를 누릅니다.
3. **Settings → Pages**에서 Source는 *Deploy from a branch*, Branch는 `main`, 폴더는 `/ (root)`로 두고 저장합니다.
4. 잠시 뒤 `https://<아이디>.github.io/kingthinking/`에서 열립니다.

## 고쳐도 주소가 그대로인 이유
주소는 아이디와 저장소 이름으로 정해집니다. 같은 저장소의 파일만 바꿔 올리면 주소는 변하지 않습니다.
저장소 이름을 바꾸거나 지우면 주소가 바뀝니다.

이미 쓰던 사람의 보드를 지키려면 `board.js`의 `KEY = 'kkori.v1'`을 바꾸지 마세요.

## 파일
- `index.html` 화면과 스타일
- `board.js` 보드, 도구, 저장, 내보내기, 생각 틀과 질문 카드
- `emoji.js`, `data/emoji.webp` 3D 이모지 이름과 그림 모음. 순서가 서로 같아야 합니다.
- `words.js` 단어 찾기, 소리 비교
- `data/words.json` 단어장. 한 줄에 `[단어, 품사, 느낌이 비슷한 단어의 줄 번호(0부터)]`
- `data/thesaurus.json` 유의어 `{"s":[...]}`, 반의어 `{"a":단어,"o":[...]}`. 줄을 더하면 바로 반영됩니다.

내 컴퓨터에서 볼 때는 폴더에서 `python3 -m http.server`를 켜고 `http://localhost:8000`을 여세요.

## 출처
- 단어와 빈도: [wordfreq](https://github.com/rspeer/wordfreq), CC BY-SA 4.0. 품사로 걸러 다듬음
- 느낌이 비슷한 단어: [spaCy ko_core_news_lg](https://github.com/explosion/spacy-models) 단어 벡터로 계산, CC BY-SA 4.0
- `data/words.json`은 위 자료에서 만들었으므로 CC BY-SA 4.0을 따릅니다.
- 3D 이모지: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), MIT ([LobeHub 묶음](https://github.com/lobehub/fluent-emoji) 사용)
- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard) (OFL), Google Fonts의 Nanum Pen Script, Nanum Brush Script, Gowun Dodum (OFL)
