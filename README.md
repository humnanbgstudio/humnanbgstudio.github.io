# TOP GOAL · humnanbg studio

[TOP GOAL 홈페이지](https://humnanbgstudio.github.io/)를 위한 한영 정적 사이트다. GitHub Pages에서 별도 빌드 없이 서비스한다. 게임 실행 파일과 영상은 이 저장소에 들어 있지 않다.

## 로컬 미리보기

저장소 루트에서 다음 명령을 실행한다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- [한국어](http://127.0.0.1:8000/?lang=ko)와 [English](http://127.0.0.1:8000/?lang=en)를 각각 확인한다. 주소의 언어 설정, 저장된 선택, 브라우저 기본 언어 순서로 적용한다.
- `index.html`을 직접 열어도 기본 화면, 갤러리, 임대 장부를 볼 수 있다. YouTube 삽입 재생은 웹 주소에서 확인한다. 플레이어에서 열리지 않으면 하단의 YouTube 링크를 사용한다.

## 공개 데모와 개발판

- `index.html`의 `#gallery`와 `#notice`는 개발판 자료다. `#install`은 공개 데모로 연결된다. 배포 빌드와 개발판의 차이를 각 구역에서 안내한다.
- 새 영상을 공개할 때는 `site.js`의 `CONFIG.trailers`에 언어별 `https://youtu.be/영상ID` 공유 주소를 넣는다. `index.html`의 `[data-film]`과 `#trailer .outside`에도 한국어 기본 주소를 넣는다. 영상 제목, 다운로드 문구, 베타 FAQ, 공지도 두 언어에서 함께 점검한다. 플레이어는 트레일러를 열 때만 생성되며 닫으면 제거된다.
- 데모가 바뀌면 `CONFIG.downloads`의 Windows와 Mac 주소를 언어별로 갱신한다. 스크립트가 꺼진 경우를 위해 `index.html`의 `#dl-win`, `#dl-mac` 한국어 기본 주소도 맞춘다. 공개 전에 로그인하지 않은 창에서 네 파일의 접근 권한과 OS별 설치 파일명을 확인한다.

## 화면과 자료 관리

- 새 소식은 `#notice` 맨 앞에 `details` 한 개를 추가한다. 날짜, 제목, 본문을 넣고 처음 열 글에만 `open`을 둔다. 한국어와 영어는 같은 위치의 `lang="ko"`, `lang="en"` 요소로 관리한다.
- 갤러리에 한 장면을 추가하려면 `.rail` 안의 `.scene`을 복사한다. `assets/shots/`의 언어별 화면은 `장면명_ko.jpg`, `장면명_en.jpg`로 저장하고 이미지의 `data-localized`에 장면명을 넣는다. 공용 이미지에는 이 속성을 생략한다. `alt`, `data-ko`, `data-en`, 제목과 본문도 갱신한다.
- `#features`의 임대 장부는 서문 빌딩을 처음 산 시점부터 같은 계약을 두 달 유지한 사례다. 게임의 `SealCapital.cs`와 `docs/gameplay/seal/README.md`에서 수치가 바뀌면 `site.js`의 `leases`에서 해당 계약의 월별 수입과 표 변화를 갱신한다. 장부 조작은 게임 저장 파일에 영향을 주지 않는다.
- 첫 화면은 게임 원화 `Pinewind.png`에서 내보낸 `assets/pinewind.jpg`를 사용한다. 소셜 공유 이미지는 `assets/top-goal-share.jpg`이며 크기는 1200×630이다. 주소가 변경되면 canonical, Open Graph, Twitter 메타 태그를 함께 수정한다.
- `site.css`에서 화면 크기에 따른 배치와 움직임 줄이기 설정을 관리한다. Anton과 Noto Sans KR Bold의 웹용 글꼴, 각 라이선스는 `assets/fonts/`에 있다. 한글 제목 글꼴은 사용 글자만 포함하므로 새 글자는 시스템 글꼴로 표시될 수 있다.

## 변경 후 확인

작은 휴대폰과 데스크톱에서 메뉴, 언어 전환과 새로고침, 갤러리의 처음과 끝, 방향키와 Esc, 장부의 세 선택, 설치 안내, 문의 주소 복사를 점검한다. 기존에 공유한 `#trailer`, `#gallery`, `#install`, `#legal` 주소도 직접 열어 본다.
