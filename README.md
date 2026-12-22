# 도연이의 다마고치

소소와플이 유도연에게 선물하는 설치형 PWA입니다.

## GitHub Pages 등록 (처음 한 번)

1. GitHub에서 새 저장소를 만듭니다. (기본 브랜치: `main`)
2. ZIP을 압축 해제하고 이 폴더 안의 모든 파일을 저장소 최상위에 업로드합니다. `index.html`, `assets/`, `icons/`, `.github/workflows/pages.yml`, `private-release/`을 포함해야 합니다.
3. 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 선택합니다.
4. **Actions → Deploy Doyeon Tamagotchi → Run workflow**를 눌러 첫 배포를 실행합니다.
5. Pages의 주소를 안드로이드 Chrome에서 열고 **앱 설치**를 누릅니다. 최초 연결 시 오프라인 파일을 준비합니다.

GitHub Pages는 기본적으로 인터넷에 공개됩니다. 업로드 전 공개 범위를 확인해 주세요. 게임의 육성 데이터와 일기는 각 접속 기기의 브라우저에만 저장됩니다.

## 생일 선물 자동 공개

- 실제 생일 그림은 암호화된 `private-release/birthday.png.enc`로만 들어 있습니다. 공개 페이지 산출물에는 암호화 파일도 포함되지 않습니다.
- 저장소 **Settings → Secrets and variables → Actions → New repository secret**에서 이름을 `BIRTHDAY_KEY`로 하고, 별도로 제공된 비공개 키 파일의 키를 값으로 붙여 넣습니다. 키 파일은 절대로 업로드하지 않습니다.
- 2027년 3월 20일 00:00(한국 시간) 이후에 GitHub Actions가 그림을 해제하고 배포합니다. 공개 전에는 수동 실행하더라도 그림이 배포되지 않습니다.
- GitHub Actions의 예약 실행은 지연되거나, 공개 저장소에 60일 동안 활동이 없으면 중지될 수 있습니다. **2027년 3월 19일에 워크플로가 활성화되어 있는지 확인**해 주세요. 3월 20일 이후 필요하면 Run workflow로 수동 배포합니다.
- 기존 생일 선물과 일러스트는 3월 20일 이후에도 이용할 수 있습니다. 한정 생일 모자와 생일 폭죽 출석 보상은 해당 날짜에만 지급됩니다.
- 생일 그림을 제외한 앱 화면·퀘스트·육성·출석은 첫 접속에서 준비되면 인터넷 연결 없이 즐길 수 있습니다.

## 저장소가 이미 있는 경우

다른 게임과 섞이지 않도록 새 저장소를 사용하는 것을 권장합니다. 저장소 이름은 자유롭게 정할 수 있습니다. 배포 주소가 `https://계정.github.io/저장소이름/` 형태여도 앱 설치 경로가 동작합니다.
