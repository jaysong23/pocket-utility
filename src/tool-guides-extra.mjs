// Rich localized reference guides, comparison tables, and tool-specific FAQs for all 18 tools.
export const toolGuidesExtra = {
  webp: {
    ko: {
      heading: '이미지 포맷별 특징과 선택 기준',
      paragraphs: [
        'WebP와 AVIF는 기존 JPG·PNG보다 같은 화질에서 파일 용량을 크게 줄여 주는 차세대 웹 이미지 형식입니다. 다만 오래된 문서 편집기, 사내 게시판, 일부 인쇄·제출 시스템에서는 WebP·AVIF 업로드를 지원하지 않는 경우가 많아 JPG나 PNG로 변환해야 합니다.',
        '이 변환기는 파일 확장자만 보지 않고 실제 파일 헤더 바이트를 검사해 AVIF·HEIC·WebP·JPG·PNG를 정확히 판별합니다. 모든 디코딩과 AVIF WASM 인코딩은 브라우저 내부 메모리와 Web Worker에서 실행되므로 원본 사진이 외부 서버로 전송되지 않습니다.'
      ],
      tableTitle: '주요 이미지 포맷 비교',
      headers: ['포맷', '투명 배경', '압축 효율', '주요 추천 용도'],
      rows: [
        ['JPG', '미지원 (흰색 배경)', '보통 (손실 압축)', '사진 첨부, 일반 게시판, 호환성 최우선'],
        ['PNG', '지원', '낮음 (무손실)', '로고, 아이콘, 텍스트·선명한 캡처'],
        ['WebP', '지원', '높음', '웹 블로그·쇼핑몰 이미지 최적화'],
        ['AVIF', '지원', '매우 높음', '고효율 웹 이미지 저장, 최신 브라우저 최적화']
      ],
      faqs: [
        ['투명 배경이 있는 WebP·AVIF를 JPG로 바꾸면 어떻게 되나요?', 'JPG 형식은 알파(투명) 채널을 지원하지 않으므로 투명한 영역을 흰색으로 채워 저장합니다. 투명 배경을 유지하려면 출력 형식을 PNG, WebP 또는 AVIF로 선택하세요.'],
        ['AVIF 변환 시 첫 실행이 조금 느린 이유는 무엇인가요?', '초기 페이지 로딩 속도를 유지하기 위해 AVIF WebAssembly 코덱은 처음 AVIF 변환이 필요할 때 한 번만 내려받아 브라우저 Worker에서 실행합니다. 변환이 끝나거나 페이지를 벗어나면 작업 메모리를 정리합니다.']
      ]
    },
    en: {
      heading: 'Choosing between WebP, AVIF, JPG and PNG',
      paragraphs: [
        'WebP and AVIF deliver noticeably smaller file sizes than legacy JPG and PNG at comparable visual quality. However, older desktop tools, office portals and document upload forms still reject WebP or AVIF, making quick local conversion essential.',
        'This converter inspects binary file signatures rather than relying only on extensions or MIME types. All decoding and AVIF WebAssembly encoding run inside your browser and Web Worker so your images never leave your device.'
      ],
      tableTitle: 'Image format comparison',
      headers: ['Format', 'Transparency', 'Compression', 'Best used for'],
      rows: [
        ['JPG', 'No (white fill)', 'Good (lossy)', 'Photos, universal uploads, legacy apps'],
        ['PNG', 'Yes', 'Lossless (larger)', 'Logos, UI screenshots, sharp text'],
        ['WebP', 'Yes', 'High', 'Modern web publishing and blogs'],
        ['AVIF', 'Yes', 'Very high', 'Smallest web assets on modern browsers']
      ],
      faqs: [
        ['What happens to transparent areas when converting to JPG?', 'JPG does not support an alpha channel, so transparent pixels are composited onto a white background. Choose PNG, WebP or AVIF if you need to keep transparency.'],
        ['Why does the first AVIF conversion take slightly longer?', 'To keep initial page loads fast, the AVIF WebAssembly codec is downloaded on demand the first time you encode or fallback-decode an AVIF image, then runs locally in a browser Worker.']
      ]
    },
    ja: {
      heading: '画像フォーマットの特徴と使い分け',
      paragraphs: [
        'WebPやAVIFは従来のJPG・PNGより高い圧縮効率で容量を削減できる次世代Web画像形式です。一方で、古いオフィスソフトや提出フォームでは未対応のことが多く、JPGやPNGへの変換が必要になります。',
        '本ツールは拡張子だけでなくファイルの先頭バイト列から形式を自動判定します。変換やAVIFのWASMエンコードはすべてブラウザー内のWeb Workerで処理するため、画像が外部サーバーに送信されることはありません。'
      ],
      tableTitle: '主要画像フォーマット比較',
      headers: ['形式', '透過対応', '圧縮効率', '主な用途'],
      rows: [
        ['JPG', '非対応（白背景）', '標準（非可逆）', '写真添付、汎用アップロード、互換性重視'],
        ['PNG', '対応', '低め（可逆）', 'ロゴ、アイコン、くっきりした画面キャプチャ'],
        ['WebP', '対応', '高い', 'ブログ・ECサイト向けの軽量Web画像'],
        ['AVIF', '対応', '非常に高い', '最新ブラウザー向けの高効率Web画像保存']
      ],
      faqs: [
        ['透過WebP・AVIFをJPGにすると背景はどうなりますか？', 'JPGは透過チャンネルを持たないため、透明部分は白背景で塗りつぶされます。透過を保ちたい場合はPNG・WebP・AVIFを選んでください。'],
        ['最初のAVIF変換に少し時間がかかるのはなぜですか？', 'ページの初期表示を軽く保つため、AVIF用のWebAssemblyコーデックは初回変換時にのみダウンロードされ、端末内のWorkerで実行されます。']
      ]
    }
  },
  heic: {
    ko: {
      heading: '아이폰 HEIC 사진 호환성과 변환 팁',
      paragraphs: [
        '아이폰과 아이패드는 저장 공간을 절약하기 위해 기본 카메라 형식으로 HEIC(HEIF)를 사용합니다. 화질 대비 용량이 작지만 Windows 구버전, 일부 쇼핑몰 리뷰, 관공서·기업 제출 폼에서는 HEIC 파일을 열거나 첨부하지 못하는 문제가 자주 생깁니다.',
        '원본 해상도를 유지한 채 JPG·PNG·WebP·AVIF로 바로 바꿀 수 있으며, 여러 장을 한꺼번에 추가해 일괄 변환하고 저장할 수 있습니다. 사진에 담긴 개인정보가 외부 서버로 전송되지 않도록 브라우저 안에서만 처리합니다.'
      ],
      tableTitle: 'HEIC 변환 시 출력 형식 선택 가이드',
      headers: ['출력 형식', '파일 크기', '호환성', '추천 상황'],
      rows: [
        ['JPG (품질 85~92%)', '작음', '최상', '증빙 서류, 이메일, 블로그·게시판 첨부'],
        ['PNG', '큼', '최상', '추가 편집용 무손실 저장, 화질 열화 방지'],
        ['WebP', '매우 작음', '높음', '웹사이트 업로드 및 용량 절감'],
        ['AVIF', '최소', '최신 브라우저', '고압축 웹 아카이브']
      ],
      faqs: [
        ['JPG 품질은 몇 %로 맞추는 것이 좋나요?', '일반 사진은 85~92% 구간이 육안상 원본과 차이를 느끼기 어려우면서도 용량을 크게 줄여 주는 균형점입니다. 문서나 영수증 글자가 많으면 92~95% 또는 PNG를 권장합니다.'],
        ['아이폰에서 촬영한 Live Photo나 HDR도 그대로 유지되나요?', '정지 픽셀 이미지로 변환하는 도구이므로 Live Photo의 움직이는 영상 구간, HDR 메타데이터, 촬영 위치 정보(EXIF)는 출력 파일에 유지되지 않습니다.']
      ]
    },
    en: {
      heading: 'iPhone HEIC compatibility and conversion tips',
      paragraphs: [
        'iPhones and iPads save photos in HEIC (HEIF) by default to save storage space. While efficient, many Windows apps, web upload forms and document portals still require standard JPG or PNG files.',
        'You can batch-convert multiple HEIC photos at original pixel dimensions into JPG, PNG, WebP or AVIF directly inside your browser without uploading personal photos to any remote server.'
      ],
      tableTitle: 'Recommended output formats for HEIC photos',
      headers: ['Output', 'File size', 'Compatibility', 'Recommended for'],
      rows: [
        ['JPG (85–92%)', 'Small', 'Universal', 'Email attachments, web forms, photo sharing'],
        ['PNG', 'Large', 'Universal', 'Lossless archiving or further graphic editing'],
        ['WebP', 'Very small', 'High', 'Websites and lightweight galleries'],
        ['AVIF', 'Smallest', 'Modern browsers', 'High-efficiency web publishing']
      ],
      faqs: [
        ['What JPG quality setting works best for iPhone photos?', 'Between 85% and 92% offers near-original visual clarity with a much smaller file size. For receipts or fine text, use 92–95% or PNG.'],
        ['Are Live Photos, HDR or EXIF location tags preserved?', 'No. Conversion outputs a single still pixel image, so Live Photo motion clips, HDR gain maps and EXIF metadata are not preserved.']
      ]
    },
    ja: {
      heading: 'iPhoneのHEIC写真と変換のコツ',
      paragraphs: [
        'iPhoneやiPadは容量を抑えるため標準でHEIC（HEIF）形式で写真を保存します。高効率な反面、Windows環境や提出用フォーム、古い編集ソフトでは開けないことがよくあります。',
        '複数のHEIC写真をまとめて追加し、元の解像度を保ったままJPG・PNG・WebP・AVIFへ変換できます。処理はすべてブラウザー内で完結するため、プライベートな写真を外部サーバーへ送信しません。'
      ],
      tableTitle: 'HEIC変換の出力形式ガイド',
      headers: ['出力形式', '容量', '互換性', 'おすすめの用途'],
      rows: [
        ['JPG（品質85〜92%）', '小さい', '最高', '書類添付、メール、一般的な共有'],
        ['PNG', '大きい', '最高', '画質劣化を避けたい再編集・保存'],
        ['WebP', '非常に小さい', '高い', 'ウェブサイト掲載・容量削減'],
        ['AVIF', '最小', '最新環境向け', '高圧縮でのWeb公開']
      ],
      faqs: [
        ['JPGの品質は何％がおすすめですか？', '通常写真は85〜92%が見た目の劣化を抑えつつ容量も減らせるバランスです。文字が多い書類や領収書は92〜95%またはPNGが適しています。'],
        ['Live PhotosやHDR・撮影情報は残りますか？', '静止画のピクセルデータとして変換するため、Live Photosの動画部分、HDR情報、位置情報などのEXIFメタデータは引き継がれません。']
      ]
    }
  },
  'pdf-to-jpg': {
    ko: {
      heading: 'PDF 페이지 이미지 추출과 해상도 선택',
      paragraphs: [
        '발표 자료, 계약서, 안내문 PDF의 특정 페이지만 메신저·블로그·문서에 이미지로 넣어야 할 때 유용합니다. 브라우저에서 PDF.js로 페이지를 직접 렌더링해 JPG로 변환하므로 기밀 문서나 개인정보가 포함된 PDF도 외부 서버에 업로드하지 않습니다.',
        '배율(해상도)을 높이면 작은 글씨와 도표가 더 선명해지지만 이미지 용량과 기기 메모리 사용량도 함께 늘어납니다. 페이지 수가 많은 PDF는 필요한 페이지만 개별 저장하거나 적절한 품질을 선택하는 것이 안정적입니다.'
      ],
      tableTitle: '용도별 권장 해상도·품질 참고',
      headers: ['용도', '권장 배율', '권장 품질', '특징'],
      rows: [
        ['메신저·빠른 공유', '1.0x ~ 1.5x', '80~85%', '가벼운 용량, 빠른 변환'],
        ['블로그·슬라이드 삽입', '1.5x ~ 2.0x', '85~90%', '글자 가독성과 용량의 균형'],
        ['세밀한 도표·문서 보관', '2.0x 이상', '90~95%', '선명한 텍스트, 메모리 사용량 증가']
      ],
      faqs: [
        ['암호가 걸린 PDF도 변환할 수 있나요?', '열기 비밀번호를 알고 있는 문서는 비밀번호 입력 칸에 입력하면 브라우저 안에서 복호화해 변환할 수 있습니다. 비밀번호는 외부로 전송되지 않습니다.'],
        ['페이지가 많은 PDF에서 변환이 느려지거나 멈추면 어떻게 하나요?', '모바일이나 메모리가 적은 환경에서는 고배율 일괄 변환 시 브라우저 메모리 한계에 닿을 수 있습니다. 배율을 낮추거나 필요한 페이지만 선택해 저장해 보세요.']
      ]
    },
    en: {
      heading: 'Choosing PDF-to-JPG scale and quality',
      paragraphs: [
        'Converting PDF pages to JPG is handy when sharing a single slide, receipt or brochure page in chats, blogs or presentations. Rendering runs locally with PDF.js inside your browser, keeping private documents off remote servers.',
        'Higher scale factors make small text and diagrams sharper while increasing file size and memory usage. For long documents, lower the scale or export only the pages you need.'
      ],
      tableTitle: 'Recommended scale and quality settings',
      headers: ['Use case', 'Scale', 'JPG quality', 'Notes'],
      rows: [
        ['Quick messaging', '1.0x – 1.5x', '80–85%', 'Small file size, fast export'],
        ['Slides and web posts', '1.5x – 2.0x', '85–90%', 'Balanced clarity and size'],
        ['Dense text or charts', '2.0x+', '90–95%', 'Crisp detail, higher memory use']
      ],
      faqs: [
        ['Can I convert password-protected PDFs?', 'Yes, if you know the open password. Entering it decrypts the document locally inside your browser without sending the password anywhere.'],
        ['Why can large PDFs feel slow on mobile devices?', 'Rendering dozens of high-resolution pages consumes browser canvas memory. Reducing scale or saving individual pages keeps memory usage low.']
      ]
    },
    ja: {
      heading: 'PDFページ書き出しの解像度と品質の目安',
      paragraphs: [
        'プレゼン資料や案内文の特定ページだけを画像としてチャットやブログに貼りたいときに便利です。ブラウザー内のPDF.jsで直接描画するため、機密文書や個人情報を含むPDFも外部サーバーへ送信されません。',
        '倍率を上げると細かい文字や図表が鮮明になりますが、容量と端末メモリ消費も増えます。ページ数が多いPDFは適切な倍率を選ぶか必要なページのみ保存すると安定します。'
      ],
      tableTitle: '用途別の倍率・品質の目安',
      headers: ['用途', '推奨倍率', 'JPG品質', '特徴'],
      rows: [
        ['チャット共有', '1.0x 〜 1.5x', '80〜85%', '軽量で素早く変換'],
        ['ブログ・資料挿入', '1.5x 〜 2.0x', '85〜90%', '文字の見やすさと容量の両立'],
        ['細かい図表・保管', '2.0x以上', '90〜95%', '高精細だがメモリ消費が増える']
      ],
      faqs: [
        ['パスワード付きPDFも変換できますか？', '閲覧パスワードが分かる場合は入力欄に指定することでブラウザー内で復号して変換できます。パスワードは外部送信されません。'],
        ['ページ数が多いPDFで処理が重くなる場合は？', '高倍率での一括変換は特にスマートフォンでメモリを多く消費します。倍率を下げるか、必要なページだけ個別に保存してください。']
      ]
    }
  },
  weeknumber: {
    ko: {
      heading: 'ISO 8601 주차 계산 규칙과 실무 활용',
      paragraphs: [
        '위크넘버(Week Number)는 1년의 각 주를 숫자로 표기하는 국제 표준(ISO 8601) 방식으로, 글로벌 물류·제조 일정, 리테일 시즌 매출 비교, 프로젝트 마일스톤 관리에서 널리 쓰입니다. ISO 주차는 항상 월요일에 시작해 일요일에 끝나며, 그해의 첫 목요일(1월 4일)이 포함된 주가 1주차(W01)가 됩니다.',
        '이 계산기는 단순 날짜 입력뿐 아니라 “내년 추석”, “52주차”, “27년 1주차”, “26-07-30” 같은 한국어 자연어와 한국 음력 변환표(1900~2050년), 2026~2027년 공휴일·대체공휴일을 함께 반영해 업무 일정을 빠르게 확인할 수 있습니다.'
      ],
      tableTitle: '2026~2027년 ISO 주차 핵심 기준',
      headers: ['연도', '총 주차 수', '1주차(W01) 기간', '마지막 주차 기간'],
      rows: [
        ['2026년', '53주차', '2025-12-29(월) ~ 2026-01-04(일)', '2026-12-28(월) ~ 2027-01-03(일)'],
        ['2027년', '52주차', '2027-01-04(월) ~ 2027-01-10(일)', '2027-12-27(월) ~ 2028-01-02(일)']
      ],
      faqs: [
        ['왜 2026년은 53주차까지 있고 2027년은 52주차까지인가요?', 'ISO 8601 규칙상 1월 1일이 목요일인 평년(또는 수요일 시작 윤년)은 1년 안에 목요일이 53번 들어가므로 53주차가 생깁니다. 2026년 1월 1일은 목요일이라 53주차 해입니다.'],
        ['미국식 주차(일요일 시작)와 ISO 주차는 어떻게 다른가요?', '미국식 달력은 일요일 시작·1월 1일 포함 주를 1주차로 보는 경우가 많지만, 국제 업무 표준인 ISO 8601과 본 계산기는 월요일 시작·1월 4일 포함 주를 1주차로 계산합니다.']
      ]
    },
    en: {
      heading: 'ISO 8601 week numbering rules and business use',
      paragraphs: [
        'ISO 8601 week numbers assign a standard numeric week (W01–W52 or W53) to every week of the year, widely used in logistics, retail comparisons, manufacturing and project scheduling. Every ISO week starts on Monday and ends on Sunday, and Week 1 is the week containing January 4 (the year’s first Thursday).',
        'In addition to standard dates, this calculator understands relative queries, two-digit years, Korean lunar holidays (1900–2050) and 2026–2027 Korean public and substitute holidays.'
      ],
      tableTitle: '2026–2027 ISO week calendar reference',
      headers: ['Year', 'Total weeks', 'Week 1 (W01)', 'Final week'],
      rows: [
        ['2026', '53 weeks', '2025-12-29 (Mon) – 2026-01-04 (Sun)', '2026-12-28 (Mon) – 2027-01-03 (Sun)'],
        ['2027', '52 weeks', '2027-01-04 (Mon) – 2027-01-10 (Sun)', '2027-12-27 (Mon) – 2028-01-02 (Sun)']
      ],
      faqs: [
        ['Why does 2026 have 53 weeks while 2027 has 52?', 'Under ISO 8601, any common year starting on Thursday (such as 2026) or leap year starting on Wednesday contains 53 Thursdays and therefore has 53 ISO weeks.'],
        ['How do ISO weeks differ from US Sunday-first weeks?', 'US calendars often start weeks on Sunday with January 1 in Week 1, whereas ISO 8601 always starts on Monday and defines Week 1 as the week containing January 4.']
      ]
    },
    ja: {
      heading: 'ISO 8601週番号のルールと実務での活用',
      paragraphs: [
        'ISO 8601週番号は1年の各週を第1週〜第52週（または第53週）で示す国際標準で、物流・製造計画、小売の週次売上比較、プロジェクト管理で広く使われています。ISO週は必ず月曜始まり・日曜終わりで、1月4日（その年最初の木曜日）を含む週が第1週になります。',
        '日付や週番号だけでなく、韓国の旧暦記念日（1900〜2050年）や2026〜2027年の韓国の祝日・振替休日もあわせて確認できます。'
      ],
      tableTitle: '2026〜2027年 ISO週番号の基準',
      headers: ['年', '総週数', '第1週（W01）', '最終週'],
      rows: [
        ['2026年', '53週', '2025-12-29(月) 〜 2026-01-04(日)', '2026-12-28(月) 〜 2027-01-03(日)'],
        ['2027年', '52週', '2027-01-04(月) 〜 2027-01-10(日)', '2027-12-27(月) 〜 2028-01-02(日)']
      ],
      faqs: [
        ['2026年が53週あり、2027年が52週なのはなぜですか？', 'ISO 8601では1月1日が木曜日の平年（2026年など）や水曜日始まりの閏年に木曜日が53回含まれるため、第53週が発生します。'],
        ['日曜始まりの週番号とはどう違いますか？', '日曜始まり・1月1日を含む週を第1週とする方式とは異なり、ISO 8601は常に月曜始まりで1月4日を含む週を第1週として計算します。']
      ]
    }
  },
  clock: {
    ko: {
      heading: '서버 시각 동기화 원리와 오차 요인 이해하기',
      paragraphs: [
        '컴퓨터나 스마트폰의 로컬 시계는 기기 내부 오실레이터와 OS 동기화 주기에 따라 실제 서버 시각과 수백 밀리초에서 수 초까지 차이가 날 수 있습니다. 이 도구는 선택한 시간 서버의 응답 시각과 왕복 지연(RTT)의 절반을 보정해 현재 시각을 표시합니다.',
        'Picture-in-Picture(PIP) 미니 창을 열면 수강 신청, 예매, 경매 등 다른 브라우저 탭을 보면서도 초 단위 시각을 계속 확인할 수 있습니다. 다만 HTTP Date 헤더는 초 단위 정밀도이므로 중요한 일정 전에는 반드시 여유 시간을 두고 확인하세요.'
      ],
      tableTitle: '동기화 출처별 특징 비교',
      headers: ['출처', '응답 기준', '정밀도', '참고 사항'],
      rows: [
        ['TimeAPI.io', '시간 API JSON', '밀리초 단위', '글로벌 공용 시간 API, 네트워크 지연 보정'],
        ['네이버 서버', 'HTTP Date 헤더', '초 단위', '네이버 CDN 응답 시각 기준, 공식 표준시 아님'],
        ['사용자 지정 서버', '대상 서버 HTTP Date', '초 단위', 'CORS 허용 HTTPS 서버만 조회 가능']
      ],
      faqs: [
        ['재동기화는 언제 누르는 것이 좋나요?', '노트북 절전 모드 해제 직후나 Wi-Fi·LTE 네트워크가 바뀐 뒤, 또는 중요한 예약 3~5분 전에 한 번 재동기화하면 기기 시계 드리프트를 줄일 수 있습니다.'],
        ['PIP 미니 창이 열리지 않을 때는 어떻게 하나요?', 'Document Picture-in-Picture는 최신 Chrome·Edge 데스크톱 브라우저에서 가장 잘 지원됩니다. 지원하지 않는 브라우저에서는 페이지 내 플로팅 미니 시계로 자동 전환됩니다.']
      ]
    },
    en: {
      heading: 'How server time synchronization works',
      paragraphs: [
        'Device clocks can drift by hundreds of milliseconds to several seconds from remote servers depending on OS sync intervals. This clock measures round-trip latency and adjusts the server timestamp accordingly.',
        'Opening the Picture-in-Picture mini window lets you watch the synced clock while working in another browser tab. Because HTTP Date headers carry one-second precision, always leave a buffer for time-critical registrations.'
      ],
      tableTitle: 'Comparison of time sources',
      headers: ['Source', 'Timestamp type', 'Precision', 'Notes'],
      rows: [
        ['TimeAPI.io', 'Time API JSON', 'Millisecond', 'Public time service with RTT compensation'],
        ['Naver server', 'HTTP Date header', '1 second', 'Reflects CDN edge HTTP Date, not official time'],
        ['Custom server', 'Target HTTP Date', '1 second', 'Requires an HTTPS server allowing CORS']
      ],
      faqs: [
        ['When should I click resync?', 'Resync after waking a laptop from sleep, switching networks, or a few minutes before a scheduled event to reduce local clock drift.'],
        ['What if Picture-in-Picture does not open?', 'Document Picture-in-Picture works best on modern desktop Chrome and Edge. On unsupported browsers, the clock automatically falls back to an in-page floating mini window.']
      ]
    },
    ja: {
      heading: 'サーバー時刻同期の仕組みと誤差の要因',
      paragraphs: [
        'PCやスマートフォンの端末時計はOSの同期タイミングによってサーバー時刻と数百ミリ秒〜数秒ずれることがあります。本ツールはサーバー応答時刻に往復通信時間（RTT）の半分を補正して表示します。',
        'PIPミニウィンドウを使えば別タブを見ながら秒単位で時刻を確認できます。ただしHTTP Dateヘッダーは秒単位の精度のため、重要な予約前には余裕をもってご確認ください。'
      ],
      tableTitle: '同期元ごとの特徴比較',
      headers: ['同期元', '取得方式', '精度', '補足'],
      rows: [
        ['TimeAPI.io', '時刻API JSON', 'ミリ秒単位', '公開時刻API、通信遅延を補正'],
        ['NAVERサーバー', 'HTTP Dateヘッダー', '秒単位', 'CDN応答時刻であり公式標準時ではありません'],
        ['指定サーバー', '対象HTTP Date', '秒単位', 'CORS許可済みのHTTPSサーバーのみ対応']
      ],
      faqs: [
        ['再同期はいつ押すのが効果的ですか？', 'スリープ復帰直後、回線切り替え後、または重要な予定の数分前に再同期すると端末時計のズレを抑えられます。'],
        ['PIPミニウィンドウが開かない場合は？', 'Document Picture-in-Pictureは主に最新のデスクトップ版Chrome・Edgeで対応しています。未対応環境ではページ内のミニ時計表示に切り替わります。']
      ]
    }
  },
  timer: {
    ko: {
      heading: '카운트다운 타이머 활용과 브라우저 알림 조건',
      paragraphs: [
        '타이머는 절대 종료 시각(타임스탬프) 기준으로 남은 시간을 계산하기 때문에, 다른 탭을 보느라 브라우저 타이머 간격이 느려져도 실제 경과 시간이 정확하게 반영됩니다. 실행 중에도 +1분·+5분 등 시간을 바로 연장하거나 일시정지할 수 있습니다.',
        '종료 시 소리 알림과 브라우저 데스크톱 알림을 함께 사용할 수 있습니다. 알림이 울리지 않는다면 브라우저 사이트 권한뿐 아니라 macOS·Windows의 방해금지(집중 모드) 설정과 기기 절전 여부를 함께 확인해 주세요.'
      ],
      tableTitle: '자주 쓰는 타이머 프리셋과 활용 예시',
      headers: ['시간', '추천 활용', '알림 팁'],
      rows: [
        ['3분 ~ 5분', '라면·차 우리기, 짧은 스트레칭', '소리 알림 켜기 권장'],
        ['10분 ~ 15분', '발표 리허설, 회의 발언 시간', 'PIP 미니 창으로 남은 시간 확인'],
        ['30분 ~ 60분', '시험 모의 풀이, 오븐·요리, 작업 블록', '브라우저 알림 허용 + 탭 유지']
      ],
      faqs: [
        ['다른 도구나 탭으로 이동해도 타이머가 계속 돌아가나요?', 'MY POCKET UTILITY 안의 다른 도구로 이동하거나 다른 브라우저 탭을 열어도 현재 탭을 닫지 않는 한 타이머는 계속 진행됩니다. 단, 브라우저 탭을 완전히 닫으면 종료 알림은 울리지 않습니다.'],
        ['테스트 알림이 안 보일 때는 어디를 확인해야 하나요?', '브라우저 주소창 왼쪽 사이트 설정에서 알림 권한이 허용되어 있는지 확인하고, OS의 집중 모드·방해금지 모드가 켜져 있지 않은지 점검해 주세요.']
      ]
    },
    en: {
      heading: 'Countdown timer behavior and notification checklist',
      paragraphs: [
        'This timer calculates remaining time from an absolute deadline timestamp rather than counting ticks, so background tab throttling does not cause drift. You can pause, resume or extend running timers on the fly.',
        'Combine sound alerts with browser notifications so you never miss the end of a session. Keep the browser tab open and check OS Focus or Do Not Disturb settings if alerts do not appear.'
      ],
      tableTitle: 'Common timer intervals and tips',
      headers: ['Duration', 'Typical use', 'Helpful setting'],
      rows: [
        ['3 – 5 min', 'Tea, cooking steps, micro-breaks', 'Enable sound alert'],
        ['10 – 15 min', 'Presentation rehearsal, stand-up', 'Pin PIP mini window'],
        ['30 – 60 min', 'Practice tests, focused tasks', 'Allow browser notifications']
      ],
      faqs: [
        ['Does the timer keep running if I switch tabs or tools?', 'Yes. As long as this browser tab stays open, the deadline continues running even when you switch to another tool or tab. Closing the tab stops scheduled alerts.'],
        ['Why did my test notification not appear?', 'Verify that notification permission is allowed in your browser site settings and that your operating system Focus or Do Not Disturb mode is turned off.']
      ]
    },
    ja: {
      heading: 'カウントダウンタイマーの仕組みと通知の注意点',
      paragraphs: [
        'このタイマーは終了予定時刻のタイムスタンプ基準で残り時間を計算するため、バックグラウンドタブで描画間隔が遅くなっても時間がずれません。実行中の時間延長や一時停止にも対応しています。',
        '終了音とブラウザー通知を併用できます。通知が表示されない場合は、ブラウザーのサイト権限に加えてOSのおやすみモード・集中モード設定もご確認ください。'
      ],
      tableTitle: 'よく使うタイマー時間と活用例',
      headers: ['時間', '主な用途', 'おすすめ設定'],
      rows: [
        ['3〜5分', '料理・お茶、短い休憩', '通知音をオン'],
        ['10〜15分', '発表練習、朝会のタイムキープ', 'PIPミニウィンドウで表示'],
        ['30〜60分', '模試・作業ブロック', 'ブラウザー通知を許可・タブ維持']
      ],
      faqs: [
        ['別のタブやツールへ移動しても動作しますか？', 'このタブを閉じない限り、サイト内の別ツールや他タブを開いていてもカウントダウンは継続します。タブを完全に閉じると通知は届きません。'],
        ['テスト通知が表示されないときの確認ポイントは？', 'ブラウザーのサイト設定で通知が許可されているか、PCやスマホの集中モード・通知ミュートが有効になっていないか確認してください。']
      ]
    }
  },
  pomodoro: {
    ko: {
      heading: '뽀모도로 기법의 기본 원리와 루틴 설계',
      paragraphs: [
        '뽀모도로 기법은 짧은 집중 시간과 의도적인 휴식을 번갈아 반복해 집중력 저하와 피로를 줄이는 시간 관리 방법입니다. 표준 구성은 25분 집중과 5분 짧은 휴식을 4회 반복한 뒤 15분 긴 휴식을 갖는 방식입니다.',
        '작업 성격에 따라 코딩·글쓰기처럼 몰입 진입 시간이 긴 업무는 50분 집중 / 10분 휴식으로 조정할 수 있습니다. 단계가 끝날 때 자동으로 다음 단계로 넘어가지 않고 알림 후 사용자가 시작하도록 설계해 휴식과 집중의 경계를 분명히 했습니다.'
      ],
      tableTitle: '대표적인 뽀모도로 루틴 비교',
      headers: ['루틴', '집중 / 짧은 휴식 / 긴 휴식', '잘 맞는 작업'],
      rows: [
        ['클래식 25/5', '25분 / 5분 / 15분 (4회 후)', '문서 정리, 이메일, 일반 학습'],
        ['딥워크 50/10', '50분 / 10분 / 20분 (4회 후)', '개발, 디자인, 긴 보고서 작성'],
        ['가벼운 15/3', '15분 / 3분 / 10분 (4회 후)', '시작이 막막한 작업, 짧은 암기']
      ],
      faqs: [
        ['긴 휴식은 몇 회 집중 후에 시작되나요?', '집중 세션을 4회 완료하면 짧은 휴식 대신 긴 휴식 단계로 자동 전환됩니다. 중간 휴식 횟수는 집중 카운트에 포함되지 않습니다.'],
        ['진행 중 페이지를 새로고침하면 상태가 초기화되나요?', '진행 중인 뽀모도로 상태와 완료 세션 수는 현재 탭의 세션 저장소에 임시 보관되므로 같은 탭에서 새로고침해도 이어서 진행할 수 있습니다.']
      ]
    },
    en: {
      heading: 'Pomodoro fundamentals and routine templates',
      paragraphs: [
        'The Pomodoro technique alternates focused work sprints with deliberate short breaks to maintain steady energy and prevent burnout. The classic cycle pairs four 25-minute focus sessions and 5-minute breaks with a longer 15-minute recovery break.',
        'For deep work such as coding or writing, you can customize durations to 50/10 minutes. Each phase waits for your confirmation after alerting so breaks and focus blocks stay intentional.'
      ],
      tableTitle: 'Popular Pomodoro schedules',
      headers: ['Routine', 'Focus / Short / Long break', 'Best suited for'],
      rows: [
        ['Classic 25/5', '25 / 5 / 15 min (every 4th)', 'Study, admin, inbox clearing'],
        ['Deep work 50/10', '50 / 10 / 20 min (every 4th)', 'Coding, design, long-form writing'],
        ['Starter 15/3', '15 / 3 / 10 min (every 4th)', 'Overcoming procrastination, quick drills']
      ],
      faqs: [
        ['When does a long break trigger?', 'After four completed focus sessions, the cycle switches to a long break automatically. Break sessions themselves do not increment the focus counter.'],
        ['Does refreshing the tab reset my Pomodoro session?', 'Active session progress is kept in your tab session storage, so reloading the same tab preserves your current countdown and completed count.']
      ]
    },
    ja: {
      heading: 'ポモドーロ・テクニックの基本と時間配分',
      paragraphs: [
        'ポモドーロは集中時間と短い休憩を交互に繰り返すことで、疲労を抑えながら高い集中を維持する時間管理法です。基本は25分集中＋5分休憩を4セット行った後に15分の長い休憩を取ります。',
        'プログラミングや執筆など立ち上がりに時間がかかる作業では50分集中＋10分休憩へ調整するのも効果的です。終了通知後に手動で次段階へ進む設計のため、メリハリを保てます。'
      ],
      tableTitle: '代表的なポモドーロ時間配分',
      headers: ['パターン', '集中 / 短休憩 / 長休憩', '向いている作業'],
      rows: [
        ['定番 25/5', '25分 / 5分 / 15分（4回後）', '学習、メール処理、事務作業'],
        ['ディープワーク 50/10', '50分 / 10分 / 20分（4回後）', '開発、デザイン、資料作成'],
        ['スモールスタート 15/3', '15分 / 3分 / 10分（4回後）', '取りかかりづらい作業、暗記']
      ],
      faqs: [
        ['長い休憩は何回目の集中後に来ますか？', '集中セッションを4回完了すると、短い休憩の代わりに長い休憩へ切り替わります。休憩自体は集中回数に含まれません。'],
        ['ページを再読み込みすると進行状況は消えますか？', '進行中の状態と完了回数はタブのセッションストレージに保持されるため、同じタブの再読み込みであれば続きから利用できます。']
      ]
    }
  },
  'path-converter': {
    ko: {
      heading: 'Windows UNC와 macOS 공유 폴더 경로 차이',
      paragraphs: [
        '사내 NAS나 파일 서버를 Windows와 macOS에서 함께 쓸 때 가장 자주 겪는 불편이 슬래시 방향과 프로토콜 접두사 차이입니다. Windows 탐색기는 역슬래시로 시작하는 UNC 경로(\\\\server\\share)를 쓰고, macOS Finder의 “서버에 연결(⌘K)”은 smb://server/share 형식을 요구합니다.',
        '이 변환기는 앞뒤 따옴표와 공백을 정리하고 한글·띄어쓰기가 포함된 폴더명도 안전하게 보존하면서 양방향으로 즉시 변환합니다. 사내에서 커스텀 프로토콜(예: sftp://, nfs://)을 쓰는 경우 직접 지정 옵션으로 맞출 수 있습니다.'
      ],
      tableTitle: '운영체제·프로토콜별 공유 경로 형식',
      headers: ['대상 형식', '경로 예시', '주요 사용 환경'],
      rows: [
        ['Windows (UNC)', '\\\\fileserver\\design\\2026', 'Windows 파일 탐색기 주소창'],
        ['macOS (SMB)', 'smb://fileserver/design/2026', 'macOS Finder → 서버에 연결 (⌘K)'],
        ['macOS (AFP)', 'afp://fileserver/design/2026', '구형 Mac 파일 공유 서버'],
        ['사용자 지정', 'sftp://fileserver/design/2026', '사내 FTP/SFTP·전용 클라이언트']
      ],
      faqs: [
        ['C:\\Users\\... 같은 로컬 드라이브 경로도 변환되나요?', '로컬 드라이브 경로(C:\\...)는 네트워크 공유 주소가 아니므로 원격 SMB 주소로 임의 변환하지 않고 로컬 경로임을 안내합니다.'],
        ['폴더 이름에 띄어쓰기나 한글이 있어도 그대로 쓸 수 있나요?', '네, 공백과 한글 폴더명을 유지해 변환합니다. 붙여넣기 즉시 자동 복사 옵션을 켜 두면 메신저로 받은 경로를 한 번에 변환·복사할 수 있습니다.']
      ]
    },
    en: {
      heading: 'Windows UNC vs. macOS SMB shared paths',
      paragraphs: [
        'Teams working across Windows and macOS frequently run into slash and protocol mismatches when sharing NAS or file-server locations. Windows File Explorer uses backslash UNC paths (\\\\server\\share), while macOS Finder’s Connect to Server dialog (⌘K) expects smb://server/share.',
        'This tool strips surrounding quotes, preserves spaces and non-ASCII folder names, and converts paths cleanly in either direction—including custom schemes like sftp:// or nfs://.'
      ],
      tableTitle: 'Shared folder path formats by platform',
      headers: ['Format', 'Example path', 'Where to paste'],
      rows: [
        ['Windows (UNC)', '\\\\fileserver\\design\\2026', 'Windows File Explorer address bar'],
        ['macOS (SMB)', 'smb://fileserver/design/2026', 'macOS Finder → Connect to Server (⌘K)'],
        ['macOS (AFP)', 'afp://fileserver/design/2026', 'Legacy Apple File Protocol servers'],
        ['Custom', 'sftp://fileserver/design/2026', 'SFTP/FTP or internal tools']
      ],
      faqs: [
        ['Does it convert local drive paths like C:\\Users\\...?', 'No. Local drive letters do not map to network shares, so local paths are preserved and flagged rather than rewritten into invalid network URLs.'],
        ['Are spaces and Korean or Japanese folder names preserved?', 'Yes. Folder names with spaces or Unicode characters are kept intact, and enabling copy-on-paste converts and copies in one step.']
      ]
    },
    ja: {
      heading: 'Windows UNCとmacOS共有パスの違い',
      paragraphs: [
        '社内NASやファイルサーバーをWindowsとmacOSで共有するとき、パスの区切り文字とプロトコル表記の違いがよく障壁になります。WindowsエクスプローラーはバックスラッシュのUNC形式（\\\\server\\share）、macOS Finderの「サーバへ接続（⌘K）」はsmb://server/share形式が必要です。',
        '前後の引用符を取り除き、スペースや日本語フォルダ名を保ったまま双方向へ変換します。sftp://などの独自プロトコルにも対応しています。'
      ],
      tableTitle: '環境別の共有パス形式比較',
      headers: ['形式', 'パスの例', '主な利用場所'],
      rows: [
        ['Windows (UNC)', '\\\\fileserver\\design\\2026', 'Windowsエクスプローラーのアドレス欄'],
        ['macOS (SMB)', 'smb://fileserver/design/2026', 'macOS Finder → サーバへ接続（⌘K）'],
        ['macOS (AFP)', 'afp://fileserver/design/2026', '旧式のMacファイル共有サーバー'],
        ['カスタム', 'sftp://fileserver/design/2026', 'SFTPクライアントや社内ツール']
      ],
      faqs: [
        ['C:\\Users\\...のようなローカルパスも変換されますか？', 'ローカルドライブのパスはネットワーク共有ではないため、誤ったSMBアドレスに書き換えずにローカルパスとして扱います。'],
        ['スペースや日本語を含むフォルダ名でも使えますか？', 'はい、空白や日本語フォルダ名をそのまま保持して変換します。貼り付け時コピーを有効にすると1操作で変換・コピーできます。']
      ]
    }
  },
  symbols: {
    ko: {
      heading: '특수문자 입력 단축키와 유니코드 호환 팁',
      paragraphs: [
        '문서 제목, 노션(Notion) 메모, SNS 프로필, 이메일 서명을 꾸밀 때 키보드에 없는 화살표·원문자·도형·단위 기호를 매번 검색하는 번거로움을 줄여 줍니다. 여러 기호를 하단 조합창에 순서대로 모아 한 번에 편집·복사할 수 있습니다.',
        '특수문자는 이미지가 아니라 표준 유니코드 텍스트이므로 어느 입력창에나 붙여넣을 수 있습니다. 다만 일부 이모지형 기호는 Windows, macOS, iOS, Android의 시스템 글꼴에 따라 흑백 기호 또는 컬러 이모지로 다르게 렌더링될 수 있습니다.'
      ],
      tableTitle: '실무에서 자주 쓰는 특수문자 카테고리',
      headers: ['카테고리', '대표 기호 예시', '자주 쓰는 곳'],
      rows: [
        ['화살표', '→ ← ↑ ↓ ↔ ↗ ↘', '프로세스 흐름, 링크 표시, 요약'],
        ['원문자·숫자', '① ② ③ ④ ⑤ ⓐ ⓑ', '문서 목록, 체크 항목, 각주'],
        ['단위·수학', '± × ÷ ≈ ° ℃ ㎡ ₩ €', '견적서, 스펙표, 보고서'],
        ['강조·구분', '· • ▪ ◆ ★ ♥ ✓ ✕', 'SNS 바이오, 제목 구분선, 체크리스트']
      ],
      faqs: [
        ['복사한 특수문자가 깨지거나 네모(□)로 보이면 왜 그런가요?', '붙여넣은 앱이나 PDF 폰트에 해당 유니코드 글리프가 포함되지 않았을 때 발생합니다. Pretendard, Noto Sans, 시스템 기본 글꼴처럼 유니코드 지원 범위가 넓은 폰트를 사용하면 대부분 정상 표시됩니다.'],
        ['기호를 하나씩 바로 복사하는 대신 여러 개를 묶어서 복사할 수 있나요?', '네. 원하는 기호를 차례대로 클릭하면 하단 조합 입력창에 계속 쌓이며, 중간에 글자를 직접 타이핑해 넣은 뒤 전체 복사 버튼으로 한 번에 가져갈 수 있습니다.']
      ]
    },
    en: {
      heading: 'Using Unicode symbols cleanly across devices',
      paragraphs: [
        'Finding arrows, circled numbers, math operators and decorative dividers repeatedly slows down writing documents, notes and social bios. Here you can browse by category, assemble multiple symbols in the bottom bar and copy everything at once.',
        'Because every symbol is standard Unicode text rather than an image, it works in any text field. Keep in mind that certain characters can render as monochrome glyphs or colored emoji depending on the OS font.'
      ],
      tableTitle: 'Frequently used symbol groups',
      headers: ['Category', 'Examples', 'Common uses'],
      rows: [
        ['Arrows', '→ ← ↑ ↓ ↔ ↗ ↘', 'Workflows, navigation cues, summaries'],
        ['Circled numbers', '① ② ③ ④ ⑤ ⓐ ⓑ', 'Lists, callouts, footnotes'],
        ['Units & math', '± × ÷ ≈ ° ℃ ㎡ $ €', 'Specs, tables, reports'],
        ['Bullets & marks', '· • ▪ ◆ ★ ♥ ✓ ✕', 'Social bios, checklists, headings']
      ],
      faqs: [
        ['Why does a copied symbol show as an empty box (□) in some apps?', 'That happens when the target app or PDF embeds a font lacking that Unicode glyph. Switching to a broad Unicode font such as Noto Sans or a system sans-serif usually resolves it.'],
        ['Can I mix regular text and multiple symbols before copying?', 'Yes. Clicking symbols appends them to the bottom composer bar where you can edit or type normal text and copy the whole string at once.']
      ]
    },
    ja: {
      heading: '特殊文字の便利な使い方と表示互換性のヒント',
      paragraphs: [
        '文書の見出し、メモ、SNSプロフィール、メール署名などで矢印・丸数字・記号・単位を毎回検索する手間を省けます。よく使う記号を下部の入力欄にまとめて並べて一括コピーできます。',
        '記号は画像ではなく標準のUnicode文字のため、ほとんどの入力欄に貼り付け可能です。ただしOSやフォントによって白黒記号やカラー絵文字として見た目が異なる場合があります。'
      ],
      tableTitle: 'よく使われる特殊文字カテゴリ',
      headers: ['カテゴリ', '記号の例', '主な用途'],
      rows: [
        ['矢印', '→ ← ↑ ↓ ↔ ↗ ↘', '手順・遷移・リンク表記'],
        ['丸数字・囲み', '① ② ③ ④ ⑤ ⓐ ⓑ', '箇条書き・注釈・項目番号'],
        ['単位・数学', '± × ÷ ≈ ° ℃ ㎡ ¥ €', '仕様表・見積書・レポート'],
        ['装飾・チェック', '· • ▪ ◆ ★ ♥ ✓ ✕', 'SNSプロフィール・区切り・チェック']
      ],
      faqs: [
        ['貼り付けた記号が「□」のように文字化けする原因は？', '貼り付け先のアプリやPDFで指定されたフォントにそのUnicode文字が含まれていない場合に起こります。システム標準フォントやNoto Sansなど広い対応フォントで改善します。'],
        ['複数の記号と普通の文字を組み合わせてコピーできますか？', 'はい。記号を押すと下部の入力欄に順番に追加され、そのまま文字を書き足してからまとめてコピーできます。']
      ]
    }
  },
  'insta-fonts': {
    ko: {
      heading: '유니코드 영문 폰트 변환 원리와 주의사항',
      paragraphs: [
        '인스타그램, X(트위터), 쓰레드(Threads), 유튜브 채널 소개처럼 글꼴을 직접 바꿀 수 없는 공간에서도 굵은 글씨(Bold), 기울임(Italic), 필기체(Script), 타자기체(Monospace) 효과를 낼 수 있습니다. 실제 폰트 파일을 바꾸는 것이 아니라, 일반 영문 알파벳과 숫자를 유니코드 수학 영숫자 기호(Mathematical Alphanumeric Symbols)로 1:1 치환하는 방식입니다.',
        '짧은 포인트 문구나 닉네임·강조 키워드에는 시선을 끄는 효과가 크지만, 긴 본문 전체에 적용하면 검색 엔진·해시태그 검색과 스크린 리더(화면 읽기 도구)가 일반 단어로 인식하지 못할 수 있으므로 핵심 단어에만 적절히 사용하는 것이 좋습니다.'
      ],
      tableTitle: '스타일별 특징과 추천 위치',
      headers: ['스타일 계열', '시각적 인상', '추천 사용처'],
      rows: [
        ['Bold / Sans Bold', '또렷하고 현대적인 강조', '프로필 이름, 소제목, 핵심 키워드'],
        ['Italic / Script', '부드럽고 감성적인 분위기', '짧은 영문 문구, 브랜드 슬로건'],
        ['Monospace', '코드·타자기 느낌의 정돈감', '날짜, 버전, 포트폴리오 태그'],
        ['Double-Struck / Circled', '장식적인 배지 느낌', '짧은 이니셜, 포인트 기호']
      ],
      faqs: [
        ['인스타그램 해시태그(#)나 검색 키워드에도 적용해도 되나요?', '유니코드 변환 문자는 일반 알파벳과 다른 코드 포인트이므로 해시태그나 검색어에 쓰면 검색에 걸리지 않습니다. 검색이 필요한 단어는 일반 영문으로 남기고 장식용 문구에만 사용하세요.'],
        ['숫자나 공백, 이모지가 섞인 문장도 깨지지 않나요?', '네. 변환 대상인 영문(및 지원 스타일의 숫자)만 치환하고 한글·일본어·공백·이모지·줄바꿈은 원본 그대로 유지합니다.']
      ]
    },
    en: {
      heading: 'How Unicode Instagram text styles work',
      paragraphs: [
        'Platforms such as Instagram, X, Threads and YouTube do not let you upload custom font files in bios or captions. This tool maps standard Latin letters and digits to Unicode Mathematical Alphanumeric Symbols so styled text can be pasted anywhere.',
        'Styled Unicode text works best for short headlines, names or accents. Avoid styling entire paragraphs or hashtags, because search indexing and screen readers treat mathematical Unicode symbols differently from plain text.'
      ],
      tableTitle: 'Style overview and best placement',
      headers: ['Style group', 'Visual feel', 'Recommended placement'],
      rows: [
        ['Bold / Sans Bold', 'Clean, high-contrast emphasis', 'Bio titles, short headings'],
        ['Italic / Script', 'Editorial or expressive look', 'Short quotes, taglines'],
        ['Monospace', 'Technical typewriter alignment', 'Dates, labels, portfolio tags'],
        ['Circled / Double-struck', 'Decorative badge look', 'Initials, compact accents']
      ],
      faqs: [
        ['Should I style hashtags or searchable keywords?', 'No. Styled Unicode characters use separate code points from standard ASCII letters, so hashtags and search queries will not match them. Keep searchable words in plain text.'],
        ['Will emoji, spaces or non-Latin text be lost?', 'No. Korean, Japanese, emoji, punctuation and line breaks pass through untouched while only supported Latin letters and digits are styled.']
      ]
    },
    ja: {
      heading: 'Unicode英字スタイル変換の仕組みと注意点',
      paragraphs: [
        'Instagram・X・Threadsなどのプロフィール欄ではフォント変更ができませんが、通常の英数字をUnicodeの数学用英数字記号へ置き換えることで太字・斜体・筆記体・等幅風の見た目を再現できます。',
        '名前や短いキャッチコピーの強調には効果的ですが、長文全体やハッシュタグに使うと検索対象外になったり音声読み上げが不自然になったりするため、ポイント使いがおすすめです。'
      ],
      tableTitle: 'スタイル別の特徴と使いどころ',
      headers: ['スタイル', '見た目の印象', 'おすすめの箇所'],
      rows: [
        ['Bold / Sans Bold', '視認性の高い強調', 'プロフィール名・見出し'],
        ['Italic / Script', 'やわらかい装飾感', '短い英字フレーズ・肩書き'],
        ['Monospace', '整ったタイプライター調', '日付・ラベル・タグ表記'],
        ['Circled / Double-struck', 'バッジ風のアクセント', 'イニシャル・短い記号']
      ],
      faqs: [
        ['ハッシュタグや検索キーワードにも使えますか？', '変換後の文字は通常のアルファベットと別のUnicode番号になるため、ハッシュタグや検索には一致しません。検索させたい語句は通常文字のままにしてください。'],
        ['日本語や絵文字、改行が混ざっていても大丈夫ですか？', 'はい。対応する英字・数字のみを変換し、日本語・絵文字・空白・改行はそのまま保持されます。']
      ]
    }
  },
  currency: {
    ko: {
      heading: '참고 환율과 실제 결제·환전 금액의 차이',
      paragraphs: [
        '해외 직구, 여행 경비 예산, 외화 인보이스 금액을 빠르게 가늠할 때 주요 15개 통화(KRW·USD·JPY·EUR·CNY·GBP 등)를 한 번에 환산할 수 있습니다. 유럽중앙은행(ECB) 기준 일별 참고 환율을 제공하는 Frankfurter API를 사용하며, 환율 기준일을 화면에 함께 표시합니다.',
        '입력한 금액은 서버로 전송하지 않고 브라우저 안에서 바로 계산합니다. 실제 카드 결제나 은행 환전 시에는 매매기준율 외에 환전 수수료(스프레드), 카드사 해외결제 수수료, 결제 전표 매입 시점의 환율이 적용되므로 1~3% 내외의 차이가 발생할 수 있습니다.'
      ],
      tableTitle: '주요 지원 통화 코드 안내',
      headers: ['통화 코드', '국가 · 통화명', '주요 활용'],
      rows: [
        ['KRW / USD', '대한민국 원 / 미국 달러', '해외 직구, SaaS 구독료, 수출입 견적'],
        ['JPY / CNY', '일본 엔 / 중국 위안', '여행 경비, 아시아권 쇼핑·도매'],
        ['EUR / GBP', '유로 / 영국 파운드', '유럽 여행, 글로벌 결제 비교'],
        ['AUD / CAD / SGD 외', '호주·캐나다·싱가포르 등 9개 통화', '유학·출장·다통화 비교']
      ],
      faqs: [
        ['환율은 얼마나 자주 갱신되나요?', 'ECB 기준 영업일마다 하루 한 번 발표되는 참고 환율을 불러옵니다. 주말·공휴일에는 가장 최근 발표된 영업일 환율이 표시되며, 새로고침 버튼으로 다시 조회할 수 있습니다.'],
        ['일본 엔화(JPY)처럼 100엔 단위로 자주 보는 통화는 어떻게 계산하나요?', '금액 입력창에 100 또는 실제 가격(예: 3500)을 넣으면 1단위 기준 환율과 함께 입력 금액의 총 환산 결과가 바로 표시됩니다.']
      ]
    },
    en: {
      heading: 'Reference exchange rates vs. actual bank or card totals',
      paragraphs: [
        'Quickly estimate international shopping totals, travel budgets or multi-currency invoices across 15 major currencies including USD, KRW, JPY, EUR and GBP. Rates are fetched from Frankfurter using published European Central Bank (ECB) reference rates, always displayed alongside the publication date.',
        'Your entered amount stays inside your browser and is never sent with the rate lookup. Real bank transfers and card charges include currency spreads, network fees and settlement-date differences, typically adding 1–3%.'
      ],
      tableTitle: 'Key supported currency codes',
      headers: ['Code', 'Currency', 'Typical use'],
      rows: [
        ['USD / KRW', 'US dollar / South Korean won', 'Cross-border SaaS, e-commerce'],
        ['JPY / CNY', 'Japanese yen / Chinese yuan', 'Travel budgets, regional trade'],
        ['EUR / GBP', 'Euro / British pound', 'European travel and billing'],
        ['AUD / CAD / SGD + 6', '9 additional major currencies', 'Global price comparison']
      ],
      faqs: [
        ['How often are the reference rates updated?', 'ECB reference rates are published once per European banking business day. On weekends and holidays, the latest published business-day rate is shown with its date.'],
        ['Is my entered amount sent to an external server?', 'No. Only the public rate table is requested; all multiplication and cross-currency math runs locally in your browser.']
      ]
    },
    ja: {
      heading: '参考為替レートと実際の決済額の違い',
      paragraphs: [
        '海外通販、旅行予算、外貨請求書の目安確認に使える主要15通貨（JPY・USD・KRW・EUR・GBPなど）対応の為替換算ツールです。欧州中央銀行（ECB）公表の参考レートをFrankfurter経由で取得し、基準日とともに表示します。',
        '入力した金額は外部へ送信せずブラウザー内で計算します。実際のカード決済や両替では為替スプレッド、海外事務手数料、売上確定日のレート差が加わるため数％の差が出ます。'
      ],
      tableTitle: '主な対応通貨コード',
      headers: ['通貨コード', '通貨名', '主な用途'],
      rows: [
        ['JPY / USD', '日本円 / 米ドル', '海外サービス料金・通販の目安'],
        ['KRW / CNY', '韓国ウォン / 中国元', 'アジア旅行・ショッピング換算'],
        ['EUR / GBP', 'ユーロ / 英ポンド', '欧州旅行・外貨請求の確認'],
        ['AUD / CAD / SGD ほか', 'その他9通貨', '複数国の価格比較']
      ],
      faqs: [
        ['為替レートはどの頻度で更新されますか？', 'ECBの営業日ごとに1日1回公表される参考レートを取得しています。土日祝日は直近の公表日レートが表示され、更新ボタンで再取得できます。'],
        ['入力した金額は外部サーバーに送信されますか？', 'いいえ。公開レート表のみを取得し、換算計算はすべて端末のブラウザー内で行います。']
      ]
    }
  },
  units: {
    ko: {
      heading: '9개 분야 단위 환산 기준과 자주 헷갈리는 단위',
      paragraphs: [
        '해외 제품 규격(인치·파운드·온스·갤런), 공학·제조 스펙(Pa·bar·psi), 부동산 면적(평·㎡), IT 용량(KB vs KiB)까지 9개 분야의 단위를 국제 표준 정의(SI 및 미국/영국 관습 단위)로 정밀하게 환산합니다.',
        '특히 데이터 용량은 1000배수(KB·MB·GB, 저장장치 제조사 표기)와 1024배수(KiB·MiB·GiB, 운영체제 이진 표기)를 명확히 구분해 제공하며, 부피의 미국 갤런(3.785L)과 영국 갤런(4.546L)도 별도 선택할 수 있습니다.'
      ],
      tableTitle: '자주 찾는 핵심 환산 기준표',
      headers: ['분야', '기준 단위', '정확한 환산 값'],
      rows: [
        ['길이', '1 inch (인치)', '2.54 cm (25.4 mm)'],
        ['무게', '1 lb (파운드) / 1 oz (온스)', '453.592 g / 28.3495 g'],
        ['면적', '1 평', '약 3.3058 ㎡ (400/121 ㎡)'],
        ['압력', '1 bar / 1 atm', '100 kPa / 101.325 kPa (≈ 14.696 psi)'],
        ['데이터', '1 KB vs 1 KiB', '1,000 B vs 1,024 B']
      ],
      faqs: [
        ['KB·MB·GB와 KiB·MiB·GiB의 차이는 무엇인가요?', 'KB·MB·GB는 SI 십진 접두사(1000의 거듭제곱)이며 SSD·하드디스크 표기에 쓰입니다. KiB·MiB·GiB는 이진 접두사(1024의 거듭제곱)로 운영체제의 파일 크기 계산과 일치합니다.'],
        ['픽셀(px)과 밀리미터(mm) 변환은 어디서 하나요?', '픽셀은 화면·인쇄 해상도(DPI)에 따라 값이 달라지므로 전용 도구인 픽셀·mm 변환기에서 72~600 DPI 기준으로 계산하고 비교할 수 있습니다.']
      ]
    },
    en: {
      heading: 'Reference conversion standards across nine categories',
      paragraphs: [
        'Convert length, weight, pressure, area, volume, temperature, speed, data storage and time using exact SI definitions and standard imperial/US customary constants.',
        'Common sources of confusion are separated explicitly: decimal storage units (KB/MB/GB, base 1000) vs. binary units (KiB/MiB/GiB, base 1024), weight ounces (oz) vs. fluid ounces (fl oz), and US vs. imperial gallons.'
      ],
      tableTitle: 'Quick reference conversion constants',
      headers: ['Category', 'Unit', 'Exact equivalent'],
      rows: [
        ['Length', '1 inch', '2.54 cm (25.4 mm)'],
        ['Weight', '1 lb / 1 oz', '453.592 g / 28.3495 g'],
        ['Area', '1 pyeong', '≈ 3.3058 m² (400/121 m²)'],
        ['Pressure', '1 bar / 1 atm', '100 kPa / 101.325 kPa (≈ 14.696 psi)'],
        ['Data', '1 KB vs 1 KiB', '1,000 B vs 1,024 B']
      ],
      faqs: [
        ['What is the difference between KB/GB and KiB/GiB?', 'KB, MB and GB use decimal powers of 1000 (commonly printed on drives), while KiB, MiB and GiB use binary powers of 1024 (used by many operating systems).'],
        ['Where can I convert pixels (px) to mm or inches?', 'Because pixel length depends on DPI resolution, use our dedicated Pixel & mm converter to calculate and compare across 72–600 DPI.']
      ]
    },
    ja: {
      heading: '9分野の単位換算基準と混同しやすい単位',
      paragraphs: [
        '海外製品のサイズ（インチ・ポンド・オンス）、工学仕様（Pa・bar・psi）、面積（㎡・坪）、データ容量（KBとKiB）まで、国際単位系（SI）とヤード・ポンド法の定義に基づいて正確に換算します。',
        'データ容量は1000進法（KB・MB・GB）と1024進法（KiB・MiB・GiB）を明確に分けており、米ガロン（3.785L）と英ガロン（4.546L）も区別して選べます。'
      ],
      tableTitle: 'よく参照される単位換算の基準',
      headers: ['分野', '基準単位', '換算値'],
      rows: [
        ['長さ', '1インチ (in)', '2.54 cm（25.4 mm）'],
        ['重さ', '1ポンド (lb) / 1オンス (oz)', '453.592 g / 28.3495 g'],
        ['面積', '1坪', '約 3.3058 ㎡（400/121 ㎡）'],
        ['圧力', '1 bar / 1 atm', '100 kPa / 101.325 kPa（約 14.696 psi）'],
        ['データ', '1 KB と 1 KiB', '1,000 B と 1,024 B']
      ],
      faqs: [
        ['KB・GBとKiB・GiBの違いは何ですか？', 'KB・MB・GBは1000の累乗（SSD等の製品表記）、KiB・MiB・GiBは1024の累乗（OS側の二進表記）です。'],
        ['ピクセル（px）とmmの変換はどこでできますか？', 'ピクセルは解像度（DPI）に依存するため、専用の「ピクセル・mm変換」ツールで72〜600 DPIを比較しながら計算できます。']
      ]
    }
  },
  'pixel-converter': {
    ko: {
      heading: '인쇄·웹 작업용 규격별 픽셀(px) 환산 참고표',
      paragraphs: [
        '포토샵, 피그마, 일러스트레이터, 인쇄 발주 시 밀리미터(mm)·센티미터(cm)·인치(in)를 픽셀(px)로 바꾸려면 반드시 기준 해상도(DPI/PPI)를 함께 정해야 합니다. 변환 공식은 px = (mm ÷ 25.4) × DPI이며, 반대로 픽셀을 물리 길이로 바꿀 때는 mm = (px ÷ DPI) × 25.4로 계산합니다.',
        '웹 화면·CSS 작업은 보통 96 DPI(또는 구형 기준 72 DPI)를 쓰고, 대형 현수막·배너처럼 멀리서 보는 출력물은 150 DPI, 명함·전단지·포스터처럼 가까이서 보는 인쇄물은 300 DPI(정밀 인쇄는 600 DPI)를 표준으로 사용합니다.'
      ],
      tableTitle: '대표 인쇄 규격별 72 · 96 · 300 DPI 픽셀 크기',
      headers: ['규격 (물리 크기)', '72 DPI (화면)', '96 DPI (웹 표준)', '300 DPI (표준 인쇄)'],
      rows: [
        ['명함 (90 × 50 mm)', '255 × 142 px', '340 × 189 px', '1,063 × 591 px'],
        ['A5 (148 × 210 mm)', '420 × 595 px', '559 × 794 px', '1,748 × 2,480 px'],
        ['A4 (210 × 297 mm)', '595 × 842 px', '794 × 1,123 px', '2,480 × 3,508 px'],
        ['A3 (297 × 420 mm)', '842 × 1,191 px', '1,123 × 1,587 px', '3,508 × 4,961 px'],
        ['정사각 100 × 100 mm', '283 × 283 px', '378 × 378 px', '1,181 × 1,181 px']
      ],
      faqs: [
        ['DPI와 PPI는 계산 공식이 다른가요?', '실무에서 DPI(인쇄 점 밀도)와 PPI(화면 픽셀 밀도)는 모두 1인치(25.4mm)당 개수를 뜻하므로 mm↔px 환산 공식은 동일합니다.'],
        ['인쇄용 작업 시 재단 여백(도련)도 포함해서 계산해야 하나요?', '네. 예를 들어 A4(210×297mm)에 사방 3mm 재단 여백이 필요하면 216×303mm 기준으로 픽셀을 계산하는 것이 안전합니다. 정확한 여백 수치는 인쇄소 가이드를 확인하세요.']
      ]
    },
    en: {
      heading: 'Print and web pixel size reference by DPI',
      paragraphs: [
        'Converting millimeters, centimeters or inches to pixels always depends on resolution (DPI/PPI). The exact formula is px = (mm ÷ 25.4) × DPI, and converting pixels back to millimeters uses mm = (px ÷ DPI) × 25.4.',
        'CSS and standard desktop web layouts use 96 DPI (72 DPI for legacy screen conventions), large banners viewed from a distance often use 150 DPI, and close-up print materials like business cards and flyers typically require 300 DPI (or 600 DPI for fine line art).'
      ],
      tableTitle: 'Common paper sizes at 72, 96 and 300 DPI',
      headers: ['Size (physical)', '72 DPI (legacy)', '96 DPI (CSS/web)', '300 DPI (print)'],
      rows: [
        ['Business card (90 × 50 mm)', '255 × 142 px', '340 × 189 px', '1,063 × 591 px'],
        ['A5 (148 × 210 mm)', '420 × 595 px', '559 × 794 px', '1,748 × 2,480 px'],
        ['A4 (210 × 297 mm)', '595 × 842 px', '794 × 1,123 px', '2,480 × 3,508 px'],
        ['A3 (297 × 420 mm)', '842 × 1,191 px', '1,123 × 1,587 px', '3,508 × 4,961 px'],
        ['Square (100 × 100 mm)', '283 × 283 px', '378 × 378 px', '1,181 × 1,181 px']
      ],
      faqs: [
        ['Is the formula different for DPI vs. PPI?', 'No. Both describe units per inch (25.4 mm), so the numeric conversion between physical length and pixels is identical.'],
        ['Should I add bleed margins before calculating print pixels?', 'Yes. If your print shop requires a 3 mm bleed on each edge of an A4 sheet (210×297 mm), calculate pixels using 216×303 mm.']
      ]
    },
    ja: {
      heading: '印刷・Web制作向けのDPI別ピクセル早見表',
      paragraphs: [
        'ミリメートル（mm）・センチメートル（cm）・インチをピクセル（px）へ換算するには基準解像度（DPI/PPI）の指定が不可欠です。計算式は px = (mm ÷ 25.4) × DPI、逆変換は mm = (px ÷ DPI) × 25.4 となります。',
        'Web・CSS標準は96 DPI（旧画面基準は72 DPI）、遠くから見るバナーは150 DPI、名刺・チラシなど手に取る印刷物は300 DPI（高精細印刷は600 DPI）が一般的な目安です。'
      ],
      tableTitle: '代表的な用紙サイズのDPI別ピクセル数',
      headers: ['サイズ（実寸）', '72 DPI（画面）', '96 DPI（Web標準）', '300 DPI（標準印刷）'],
      rows: [
        ['名刺（90 × 50 mm）', '255 × 142 px', '340 × 189 px', '1,063 × 591 px'],
        ['A5（148 × 210 mm）', '420 × 595 px', '559 × 794 px', '1,748 × 2,480 px'],
        ['A4（210 × 297 mm）', '595 × 842 px', '794 × 1,123 px', '2,480 × 3,508 px'],
        ['A3（297 × 420 mm）', '842 × 1,191 px', '1,123 × 1,587 px', '3,508 × 4,961 px'],
        ['正方形（100 × 100 mm）', '283 × 283 px', '378 × 378 px', '1,181 × 1,181 px']
      ],
      faqs: [
        ['DPIとPPIで計算式は変わりますか？', 'いいえ。どちらも1インチ（25.4mm）あたりの密度を示すため、mmとpxの換算式は同じです。'],
        ['印刷用の塗り足し（裁ち落とし）も計算に含めるべきですか？', 'はい。例えばA4（210×297mm）に周囲3mmの塗り足しが必要な場合は、216×303mmでピクセル数を計算すると安全です。']
      ]
    }
  },
  markdown: {
    ko: {
      heading: '마크다운 문법 요약과 안전한 HTML 변환',
      paragraphs: [
        '마크다운(Markdown)은 일반 텍스트 기호만으로 제목, 굵게, 표, 체크리스트, 코드블록을 빠르게 작성하는 경량 문서 형식입니다. 이 변환기는 GitHub Flavored Markdown(GFM)을 지원하며, 한국어·일본어 문서에서 자주 깨지는 “**+26%**로” 같은 기호+조사 강조 경계까지 자연스럽게 처리합니다.',
        '변환 결과는 DOMPurify로 스크립트와 위험한 속성을 제거해 안전하게 정리합니다. 완성형 HTML로 저장하면 본문의 첫 번째 `# 헤딩 1`을 `<title>`과 파일 이름으로 자동 반영하며, 필요하면 상단 입력칸에서 원하는 제목으로 바꿀 수 있습니다.'
      ],
      tableTitle: '자주 쓰는 마크다운 문법 요약',
      headers: ['서식', '마크다운 입력', '변환 결과'],
      rows: [
        ['제목 (H1~H3)', '# 제목 / ## 소제목', '<h1> / <h2> (H1은 <title> 자동 반영)'],
        ['굵게 · 기울임 · 취소선', '**강조**, *기울임*, ~~취소~~', '<strong>, <em>, <del>'],
        ['체크리스트', '- [x] 완료 / - [ ] 진행 중', '읽기 전용 체크박스 목록'],
        ['코드블록', '```js ... ```', '고정폭 <pre><code> 블록'],
        ['링크 · 표', '[텍스트](URL), | A | B |', '<a> 하이퍼링크, HTML <table>']
      ],
      faqs: [
        ['HTML 본문만과 스타일 포함 완성형 HTML의 차이는 무엇인가요?', '본문 HTML만은 블로그 에디터나 기존 웹페이지에 바로 붙여넣을 조각 코드를 만들고, 완성형 HTML은 브라우저에서 단독으로 열어도 깔끔하게 보이도록 <head>, <title>, 기본 CSS 스타일을 포함합니다.'],
        ['일반 텍스트(Plain Text) 모드는 언제 쓰나요?', 'AI 답변이나 노션·깃허브 문서에서 **, ##, - 같은 마크다운 기호를 깔끔히 걷어내고 메일·메신저·보고서에 붙여넣을 때 유용합니다.']
      ]
    },
    en: {
      heading: 'Markdown syntax quick reference and safe export',
      paragraphs: [
        'Markdown lets you write structured documents—headings, bold text, tables, checklists and fenced code—using plain text syntax. This converter supports GitHub Flavored Markdown (GFM) plus CJK-friendly emphasis boundaries for Korean and Japanese text.',
        'All generated HTML is sanitized with DOMPurify to strip scripts and unsafe attributes. In Complete HTML mode, the top-level # H1 heading automatically populates <title> and the download filename, with manual override available anytime.'
      ],
      tableTitle: 'Common Markdown syntax',
      headers: ['Element', 'Markdown syntax', 'Output'],
      rows: [
        ['Headings', '# Title / ## Section', '<h1> / <h2> (H1 auto-sets <title>)'],
        ['Emphasis', '**bold**, *italic*, ~~strike~~', '<strong>, <em>, <del>'],
        ['Task list', '- [x] Done / - [ ] Next', 'Read-only checkbox list'],
        ['Code block', '```js ... ```', 'Monospace <pre><code> block'],
        ['Links & tables', '[Label](URL), | A | B |', '<a> links and HTML <table>']
      ],
      faqs: [
        ['When should I pick HTML body only vs. Complete HTML?', 'Choose HTML body only to paste into an existing CMS or blog editor. Choose Complete HTML to download a standalone .html file with <title> and clean built-in styling.'],
        ['What does Plain Text (.txt) mode keep?', 'It strips Markdown punctuation while keeping paragraphs, list markers, tab-separated tables, checkbox symbols and link URLs intact.']
      ]
    },
    ja: {
      heading: 'マークダウン記法の早見表と安全なHTML出力',
      paragraphs: [
        'マークダウンはプレーンテキスト記号だけで見出し・太字・表・チェックリスト・コードブロックを書ける軽量記法です。GitHub Flavored Markdown（GFM）に対応し、日本語・韓国語で記号直後に助詞が続く太字表現も自然に変換します。',
        '出力HTMLはDOMPurifyでスクリプトや危険な属性を除去します。スタイル付きHTML文書では先頭の # 見出し1 を<title>とファイル名へ自動反映し、必要に応じて上書きできます。'
      ],
      tableTitle: 'よく使うマークダウン記法',
      headers: ['書式', '入力例', '変換結果'],
      rows: [
        ['見出し', '# 見出し / ## 小見出し', '<h1> / <h2>（H1は<title>に自動反映）'],
        ['強調・打消し', '**太字**, *斜体*, ~~取消~~', '<strong>, <em>, <del>'],
        ['チェックリスト', '- [x] 完了 / - [ ] 未完了', 'チェックボックス付きリスト'],
        ['コードブロック', '```js ... ```', '等幅の<pre><code>表示'],
        ['リンク・表', '[文字](URL), | A | B |', '<a>リンクとHTML<table>']
      ],
      faqs: [
        ['「HTML本文のみ」と「スタイル付きHTML文書」の違いは？', 'HTML本文のみはCMSやブログ編集欄への貼り付け向け、スタイル付きHTML文書は単体で開いても見やすい<head>・<title>・基本CSS付きのファイル出力向けです。'],
        ['Plain Text（.txt）モードはどんなときに便利ですか？', 'AIの出力やメモから**や##などの記号を取り除き、メールやチャットへ読みやすく貼り付けたいときに便利です。']
      ]
    }
  },
  'url-linter': {
    ko: {
      heading: 'SNS 공유 미리보기와 필수 메타태그 체크리스트',
      paragraphs: [
        '웹페이지 링크를 카카오톡, 슬랙, X(트위터), 페이스북, 링크드인에 공유할 때 나타나는 제목·설명·썸네일은 HTML `<head>` 안의 Open Graph(`og:*`)와 Twitter Card 메타태그가 결정합니다. 태그가 비어 있거나 상대 경로 이미지를 쓰면 공유 카드가 깨지거나 엉뚱한 이미지가 노출될 수 있습니다.',
        '공개 URL을 입력하면 서버가 HTML을 읽어 주요 태그 누락·중복·절대 URL 여부를 점검합니다. 로그인 페이지나 봇 차단이 걸린 사이트는 브라우저에서 페이지 소스(HTML)를 복사해 바로 검사할 수 있습니다.'
      ],
      tableTitle: '주요 공유·SEO 메타태그 권장 기준',
      headers: ['태그', '역할', '권장 기준'],
      rows: [
        ['<title> / og:title', '검색·공유 카드 제목', '30~60자 이내, 페이지별 고유 문구'],
        ['description / og:description', '요약 설명 문구', '70~155자 이내 핵심 요약'],
        ['og:image', '공유 카드 대표 이미지', '1200 × 630px, https:// 절대 URL 권장'],
        ['link[rel="canonical"]', '대표 URL 지정', '중복 색인 방지를 위한 정규 URL'],
        ['twitter:card', 'X(트위터) 카드 형식', 'summary_large_image 또는 summary']
      ],
      faqs: [
        ['og:image에 /og/image.png 같은 상대 경로를 써도 되나요?', '일부 플랫폼은 상대 경로를 해석하지 못해 썸네일이 비어 보입니다. 반드시 https://도메인/경로 형태의 절대 URL을 사용하는 것을 권장합니다.'],
        ['메타태그를 수정했는데 카카오톡이나 X에서 예전 미리보기가 계속 뜹니다.', '각 메신저·SNS 플랫폼이 이전 공유 카드를 일정 기간 캐시하기 때문입니다. 이 도구에서 변경된 태그가 정상 확인되었다면 각 플랫폼의 캐시 초기화(디버거) 도구로 갱신해 주세요.']
      ]
    },
    en: {
      heading: 'Social share previews and essential meta tag checklist',
      paragraphs: [
        'When a link is shared on Slack, X, Facebook, LinkedIn or messaging apps, the preview card relies on Open Graph (og:*) and Twitter Card tags inside the page <head>. Missing descriptions or relative image paths often produce broken or blank cards.',
        'Enter any public URL to inspect core tags, duplicate declarations and absolute URL hygiene. For authenticated or bot-protected pages, paste the raw page source HTML to run the same inspection locally.'
      ],
      tableTitle: 'Recommended meta tag specifications',
      headers: ['Tag', 'Purpose', 'Recommended guideline'],
      rows: [
        ['<title> / og:title', 'Search & share headline', '30–60 chars, unique per page'],
        ['description / og:description', 'Card & snippet summary', '70–155 chars, concise value'],
        ['og:image', 'Share preview image', '1200 × 630 px, absolute https:// URL'],
        ['link[rel="canonical"]', 'Canonical URL signal', 'Full preferred URL for indexing'],
        ['twitter:card', 'X card layout', 'summary_large_image or summary']
      ],
      faqs: [
        ['Can og:image use a relative path like /og/card.png?', 'Many social crawlers fail to resolve relative image URLs. Always provide a full https:// absolute URL for og:image and twitter:image.'],
        ['Why do chat apps still show an old preview after I update my tags?', 'Messaging and social platforms cache link previews. Once this checker confirms your new tags, clear the cache using that platform’s link debugger or wait for cache expiry.']
      ]
    },
    ja: {
      heading: 'SNS共有プレビューと主要メタタグの確認基準',
      paragraphs: [
        'LINE・Slack・X・FacebookなどにURLを共有した際のカード表示は、HTMLの<head>内にあるOpen Graph（og:*）やTwitter Cardタグによって決まります。タグの欠落や相対パス画像があるとプレビューが崩れる原因になります。',
        '公開URLを入力すると主要タグの有無・重複・絶対URL形式をチェックします。ログインが必要なページやボット制限があるサイトは、ページのHTMLソースを直接貼り付けて端末内で検証できます。'
      ],
      tableTitle: '主要メタタグの推奨目安',
      headers: ['タグ', '役割', '推奨基準'],
      rows: [
        ['<title> / og:title', '検索・共有タイトル', '30〜60文字程度、ページ固有の内容'],
        ['description / og:description', '概要文', '70〜155文字程度で簡潔に要約'],
        ['og:image', '共有サムネイル画像', '1200 × 630px、https://絶対URL推奨'],
        ['link[rel="canonical"]', '正規URL指定', '重複インデックス防止の代表URL'],
        ['twitter:card', 'Xカード形式', 'summary_large_image または summary']
      ],
      faqs: [
        ['og:imageに /og/image.png のような相対パスは使えますか？', '多くのSNSクローラーは相対パスを正しく読み込めません。https://から始まる絶対URLの指定を推奨します。'],
        ['タグを直したのにSNSで古いプレビューが表示されるのはなぜ？', '各SNSやチャットアプリが一定期間キャッシュを保持するためです。本ツールで新しいタグを確認したうえで、各プラットフォームのキャッシュ更新ツールをご利用ください。']
      ]
    }
  },
  'url-expander': {
    ko: {
      heading: '단축 URL 이동 경로와 추적 파라미터 읽기',
      paragraphs: [
        'bit.ly, t.co, me2.do 같은 단축 링크는 클릭하기 전까지 최종 목적지 도메인과 숨겨진 쿼리 파라미터를 알기 어렵습니다. 이 도구는 서버에서 최대 8회까지 HTTP 리디렉션(301·302·307·308)을 안전하게 추적해 최종 도착 주소와 각 이동 단계를 보여 줍니다.',
        '또한 URL 뒤에 붙은 쿼리 파라미터를 표로 분해해 캠페인 추적(UTM), 광고 클릭 식별자(gclid·fbclid), 제휴·추천 코드 가능 항목을 구분해 주므로 링크 공유 전 불필요한 추적 꼬리표를 정리할 때도 유용합니다.'
      ],
      tableTitle: '자주 보이는 URL 추적 파라미터 종류',
      headers: ['파라미터 예시', '분류', '일반적인 의미'],
      rows: [
        ['utm_source, utm_medium, utm_campaign', '캠페인 추적', '유입 채널·매체·캠페인 분석용 태그'],
        ['gclid, fbclid, msclkid, ttclid', '광고·클릭 추적', '검색·SNS 광고 클릭 식별자'],
        ['ref, aff, partner, code', '제휴·추천 코드', '추천인 또는 어필리에이트 식별 가능'],
        ['id, page, q, sort', '일반 파라미터', '게시글 번호·검색어·정렬 등 기능 매개변수']
      ],
      faqs: [
        ['단축 URL을 조회하면 내가 직접 클릭한 것과 같은가요?', '이 도구는 HTTP 리디렉션만 추적하며 브라우저 쿠키를 전달하거나 자바스크립트를 실행하지 않습니다. 다만 대상 서버에 HTTP 요청이 전송되므로 단축 링크의 클릭 집계에는 1회 반영될 수 있습니다.'],
        ['최종 목적지가 확인되면 안전한 사이트라고 보장되나요?', '아니요. 도메인과 파라미터를 미리 확인하는 용도일 뿐 악성코드·피싱 여부를 보증하지 않습니다. 낯선 도메인은 접속 전 공식 주소와 대조해 주세요.']
      ]
    },
    en: {
      heading: 'Inspecting redirect chains and URL tracking parameters',
      paragraphs: [
        'Shortened links hide both the final destination domain and any attached query parameters until you open them. This tool safely follows up to 8 HTTP redirects (301, 302, 307, 308) on the server without sending your cookies or running page scripts.',
        'It also parses query parameters into a readable table, highlighting campaign tags (UTM), ad click IDs (gclid, fbclid) and possible affiliate or referral codes so you can inspect or clean links before sharing.'
      ],
      tableTitle: 'Common URL query parameters',
      headers: ['Parameter examples', 'Classification', 'Typical meaning'],
      rows: [
        ['utm_source, utm_medium, utm_campaign', 'Campaign tracking', 'Analytics source, channel and campaign tags'],
        ['gclid, fbclid, msclkid, ttclid', 'Ad click tracking', 'Paid ad click attribution identifiers'],
        ['ref, aff, partner, code', 'Possible referral', 'Affiliate or partner referral parameters'],
        ['id, page, q, sort', 'General parameter', 'Functional page, item or search options']
      ],
      faqs: [
        ['Does expanding a link send my browser cookies or run JavaScript?', 'No. The lookup only inspects HTTP redirects without forwarding cookies or executing JavaScript, though the request itself may be logged as a click by the shortener.'],
        ['Does resolving a link guarantee that the destination is safe?', 'No. Seeing the destination domain and parameters helps you judge a link before clicking, but it is not a malware or phishing guarantee.']
      ]
    },
    ja: {
      heading: '短縮URLの転送経路と追跡パラメーターの見方',
      paragraphs: [
        'bit.lyなどの短縮URLは開くまで最終的なドメインや付与されたパラメーターが分かりません。本ツールはサーバー側で最大8回のHTTPリダイレクトを追跡し、転送経路と最終URLを表示します。',
        'あわせてURL内のクエリパラメーターを一覧化し、UTMキャンペーンタグ、広告クリックID（gclid・fbclid）、アフィリエイト・紹介コード候補を分かりやすく分類します。'
      ],
      tableTitle: 'よく見かけるURLパラメーターの分類',
      headers: ['パラメーター例', '分類', '一般的な役割'],
      rows: [
        ['utm_source, utm_medium, utm_campaign', 'キャンペーン追跡', '流入元・媒体・施策の計測タグ'],
        ['gclid, fbclid, msclkid, ttclid', '広告・クリック追跡', '広告クリック識別用のID'],
        ['ref, aff, partner, code', '紹介・提携候補', 'アフィリエイトや紹介コードの可能性'],
        ['id, page, q, sort', '一般パラメーター', 'ページ番号・検索語・並び順などの機能値']
      ],
      faqs: [
        ['展開時に自分のCookieやJavaScriptは実行されますか？', 'いいえ。Cookieを転送せずJavaScriptも実行せずにHTTP転送のみを確認します。ただし短縮サービス側のクリック数に計上される場合があります。'],
        ['最終URLが分かれば安全なサイトと判断できますか？', 'いいえ。移動先ドメインを事前確認するためのツールであり、フィッシングや安全性を保証するものではありません。']
      ]
    }
  },
  'character-counter': {
    ko: {
      heading: '공백 포함·제외 글자수와 바이트 계산 기준',
      paragraphs: [
        '자기소개서, 공기업·대기업 지원서, 문자 메시지(SMS/LMS), 검색 메타태그, SNS 게시물은 플랫폼마다 글자수 또는 바이트(Byte) 계산 기준이 다릅니다. 이 도구는 화면에 보이는 글자 단위(Grapheme Cluster) 기준으로 공백 포함·제외 글자수를 정확히 세고, 한글 2바이트 환산과 실제 UTF-8·UTF-16 바이트를 동시에 보여 줍니다.',
        '이모지(예: 가족·국기·피부색 조합 이모지)는 내부적으로 여러 코드 단위로 구성되어 일반 JavaScript `.length`로는 2~7자로 과다 계산되지만, 여기서는 사람이 보는 1글자 기준으로 세면서 UTF-16 코드 단위도 별도로 확인할 수 있습니다.'
      ],
      tableTitle: '주요 플랫폼·문서별 권장 글자수 및 바이트 기준',
      headers: ['용도 · 플랫폼', '일반적인 제한 기준', '확인할 항목'],
      rows: [
        ['SMS 단문 문자', '90 바이트 (한글 약 45자)', '한글 2 · 영문 1바이트 환산'],
        ['LMS 장문 문자', '2,000 바이트 (한글 약 1,000자)', '한글 2 · 영문 1바이트 환산'],
        ['채용 자기소개서', '500자 / 700자 / 1,000자', '공백 포함 또는 공백 제외 글자수'],
        ['SEO 메타 설명', '한국어 70~120자 / 영어 155자', '공백 포함 글자수'],
        ['DB VARCHAR(UTF-8)', '컬럼 바이트 상한', 'UTF-8 바이트 (한글 1자 = 3바이트)']
      ],
      faqs: [
        ['UTF-8 바이트에서 한글이 3바이트로 계산되는 이유는 무엇인가요?', 'UTF-8 인코딩 표준에서는 영문·숫자(ASCII)는 1바이트, 한글 완성형과 한자는 3바이트, 대부분의 이모지는 4바이트를 차지합니다. 반면 구형 EUC-KR 기준 참고값인 “한글 2바이트 환산”은 별도 항목으로 함께 제공합니다.'],
        ['줄바꿈(엔터)도 글자수에 포함되나요?', '공백 포함 글자수에는 띄어쓰기·탭·줄바꿈이 포함되며, 공백 제외 글자수에서는 모두 제외됩니다. 제출처에 따라 줄바꿈을 1자 또는 2바이트(CRLF)로 세는 경우가 있으니 여유 있게 맞추는 것이 좋습니다.']
      ]
    },
    en: {
      heading: 'Grapheme character counts vs. UTF-8 and 2-byte estimates',
      paragraphs: [
        'Job applications, SMS gateways, social posts, SEO snippets and database fields all enforce different length limits. This counter measures visible grapheme clusters with and without whitespace alongside UTF-8 bytes, UTF-16 bytes and East Asian 2-byte estimates.',
        'Complex emoji sequences (flags, skin tones, ZWJ combinations) often look like 2–7 characters to naive string-length checks. Here they count accurately as one visible character while exposing raw Unicode code points and UTF-16 code units separately.'
      ],
      tableTitle: 'Typical length limits by platform',
      headers: ['Context', 'Typical limit', 'Metric to watch'],
      rows: [
        ['SMS (Korean/legacy)', '90 bytes', '2-byte / 1-byte estimate'],
        ['SEO title / description', '60 chars / 155 chars', 'Characters with whitespace'],
        ['X (Twitter) post', '280 weighted chars', 'Characters with whitespace'],
        ['UTF-8 DB column', 'Byte limit', 'UTF-8 bytes (CJK = 3 B, emoji = 4 B)']
      ],
      faqs: [
        ['Why do Korean or Japanese characters take 3 bytes in UTF-8?', 'Under UTF-8 encoding, ASCII letters use 1 byte, Hangul/Kanji/Kana use 3 bytes, and most emoji use 4 bytes. We also show a 2-byte estimate separately for legacy Korean/Japanese forms.'],
        ['Are line breaks counted in characters with whitespace?', 'Yes. Spaces, tabs and line breaks are counted in the total and excluded from the whitespace-free count.']
      ]
    },
    ja: {
      heading: '見た目の文字数とUTF-8・2バイト換算の違い',
      paragraphs: [
        '応募書類、SNS投稿、SEOのメタ説明、データベースの容量制限など、提出先ごとに文字数やバイト数の計算ルールは異なります。本ツールは見た目の文字単位（書記素クラスタ）で空白あり・なしの文字数を数えつつ、UTF-8・UTF-16バイト数と2バイト換算を同時に表示します。',
        '絵文字の結合シーケンスも1文字として正確にカウントし、UnicodeコードポイントやUTF-16コード単位も分けて確認できます。'
      ],
      tableTitle: '用途別の文字数・バイト数目安',
      headers: ['用途・サービス', '一般的な目安', '確認する項目'],
      rows: [
        ['SEOタイトル / 説明', '30〜35文字 / 80〜120文字', '空白を含む文字数'],
        ['X（旧Twitter）投稿', '全角140文字 / 半角280文字', '空白を含む文字数'],
        ['履歴書・ES', '300〜800文字', '空白あり・なし文字数'],
        ['UTF-8 DBカラム', 'バイト上限', 'UTF-8バイト数（日本語1文字=3B）']
      ],
      faqs: [
        ['UTF-8で日本語が1文字3バイトになるのはなぜですか？', 'UTF-8規格ではASCII英数字が1バイト、ひらがな・カタカナ・漢字・ハングルが3バイト、多くの絵文字が4バイトを占めるためです。'],
        ['改行も文字数に含まれますか？', '「空白を含む文字数」にはスペース・タブ・改行が含まれ、「空白を除く文字数」ではすべて除外されます。']
      ]
    }
  },
  'lorem-ipsum': {
    ko: {
      heading: '디자인 시안에서 더미 텍스트를 쓰는 이유',
      paragraphs: [
        '웹페이지, 앱 UI, 리플렛, 발표 자료의 레이아웃을 잡을 때 실제 원고가 아직 없거나 문장 내용에 시선이 빼앗기면 타이포그래피·여백·줄바꿈 균형을 객관적으로 보기 어렵습니다. 더미 텍스트(Placeholder Copy)는 글줄 길이와 밀도만 집중해서 점검할 수 있게 해 줍니다.',
        '라틴어 Lorem ipsum뿐 아니라 한글과 일본어는 글자 폭·자간·행간과 줄바꿈(어절 vs 문자 단위) 특성이 완전히 다릅니다. 실제 서비스 언어에 맞춰 한글·일본어 무의미 문구로 테스트하면 실제 배포 시 줄 넘침이나 카드 높이 깨짐을 미리 잡을 수 있습니다.'
      ],
      tableTitle: '언어별 더미 텍스트 활용 가이드',
      headers: ['언어 옵션', '줄바꿈 특성', '추천 시안 용도'],
      rows: [
        ['라틴어 · Lorem ipsum', '단어 공백 기준, 가변 폭', '영문·글로벌 UI, 전통 디자인 시안'],
        ['한국어 (의미 없는 조합)', '어절 단위, 네모꼴 밀도 높음', '국문 웹·앱 카드, 본문 행간 테스트'],
        ['일본어 (의미 없는 조합)', '공백 없는 연속 문자, 한자·가나 혼용', '일문 UI, 긴 문장 줄바꿈 테스트']
      ],
      faqs: [
        ['문단 수 외에 정확한 글자수나 단어수로 맞출 수 있나요?', '네. 분량 기준에서 문단 수·단어 수·글자 수 중 원하는 기준을 선택하면 지정한 길이에 정확히 맞춰 생성합니다.'],
        ['생성된 한국어·일본어 문장이 실제로 의미가 없나요?', '네. 실제 기사나 저작물 문장을 복사하지 않고, 레이아웃 검토에 방해가 되지 않도록 무의미한 어휘와 구절을 브라우저 안에서 조합해 생성합니다.']
      ]
    },
    en: {
      heading: 'Why designers test layouts with localized dummy text',
      paragraphs: [
        'When reviewing wireframes, landing pages or print templates before final copy is ready, meaningful draft text often distracts reviewers from spacing, hierarchy and line length. Neutral placeholder copy keeps feedback focused on layout.',
        'Korean and Japanese typography differ significantly from Latin text in character width, density and line-breaking behavior. Testing with localized non-sense filler helps catch card overflow and awkward wrapping early.'
      ],
      tableTitle: 'Choosing placeholder text by script',
      headers: ['Language option', 'Wrapping behavior', 'Best used for'],
      rows: [
        ['Latin · Lorem ipsum', 'Space-delimited words', 'English and international wireframes'],
        ['Korean filler', 'Space-delimited Hangul blocks', 'Korean UI cards and reading rhythm'],
        ['Japanese filler', 'No spaces, mixed Kana/Kanji', 'Japanese UI wrapping and density checks']
      ],
      faqs: [
        ['Can I generate an exact character or word count?', 'Yes. Switch the length unit between paragraphs, words and characters to fit strict UI containers or preview truncation rules.'],
        ['Does the generator copy real copyrighted articles?', 'No. All Latin, Korean and Japanese passages are assembled locally in your browser from neutral vocabulary lists with no external text fetching.']
      ]
    },
    ja: {
      heading: 'デザイン案で多言語ダミーテキストを使う理由',
      paragraphs: [
        'Webサイトやアプリ画面のレイアウト検証で本原稿が未確定のとき、意味のある仮文章を入れると内容に意識が向き、余白や文字組みの確認がしづらくなります。ダミーテキストを使うことで純粋に視覚バランスを検証できます。',
        '欧文のLorem ipsumと日本語・韓国語では文字幅や改行位置、行間の詰まり具合が大きく異なります。実際の公開言語に近いダミー文でテストしておくと、実装後の文字あふれを事前に防げます。'
      ],
      tableTitle: '言語別ダミーテキストの使い分け',
      headers: ['言語オプション', '改行・組版の特徴', 'おすすめの用途'],
      rows: [
        ['ラテン語 · Lorem ipsum', '単語スペース区切り', '英語・グローバルUIの試作'],
        ['韓国語ダミー文', '分かち書き・四角い字面', '韓国語版画面の密度確認'],
        ['日本語ダミー文', 'スペースなし・漢字かな混在', '日本語UIの折り返し・行間確認']
      ],
      faqs: [
        ['段落数だけでなく正確な文字数・単語数で生成できますか？', 'はい。「分量の単位」を段落数・単語数・文字数から選ぶことで、指定した長さに合わせて生成できます。'],
        ['実在する記事や著作物の文章が使われていますか？', 'いいえ。外部から文章を取得せず、意味がつながらない語句をブラウザー内で組み合わせて生成しています。']
      ]
    }
  }
};
