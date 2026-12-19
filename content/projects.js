/* 프로젝트 목차·상세 데이터. = 뒤의 { } 는 JSON 그대로입니다. 목록 순서 = 목차 순서.
   - 아웃백·우주도서관·OCM·OZ TRIP·경매 드래프트·카드뉴스 자동화: 김시언_포트폴리오_카카오뱅크.pdf(2026.10)에서 옮김 (우주도서관은 2026-11-20 개발 기록·논문 자료로 보강)
   - 스쿨존윅·이사이상무·기억의 궁전: 각 GitHub 저장소 README·CONTRIBUTORS·커밋 기록에서 옮김(2026-11). 팀 결과는 metricsNote에 '팀 결과'로 표시 (SEED는 제작 중단으로 2026-11-05 목록에서 뺌)
   problem·judgmentEvidence·approach·outcome·learned 는 문장 배열. {"label","text"} 는 이름표가 붙은 줄로 표시.
   cover: 목차 카드·상세 위쪽 소표지 (metric = 확인된 지표 → 블록 구성, symbol = 상징 → 빛 → 이름,
          board = 보드게임 판 위를 팀 말이 달림, book = 카드뉴스가 책처럼 넘어감, flight = 낮게 날던 오목눈이가 하늘 높이, video = 실제 사이트 시연 영상).
   role·period·outcome·link·image 가 null 이면 화면에서 숨기거나 '보완 예정'으로 표시합니다. 작성법은 README.md */
window.BULSSI_PROJECTS = {
  "schemaVersion": 1,
  "projects": [
    {
      "id": "space",
      "name": "우주도서관",
      "desc": "생일 날짜로 NASA·ESA 관측 자료를 찾아보는 한국어 서비스",
      "tags": "우주 정보 콘텐츠 접근성 NASA ESA",
      "problem": [
        "NASA가 1995년 6월 16일부터 매일 올리는 천문 사진(APOD)과 공개 관측 자료는 영어라 일반인이 찾아보기 어렵습니다.",
        "타깃을 교육 플랫폼에서 우주를 좋아하는 일반인으로 바꾸고, 들어올 이유를 만들어야 했습니다."
      ],
      "approach": [
        {
          "label": "훅",
          "text": "“내 생일에 우주에선 어떤 일이 있었을까?”(가볍다고 판단해 교체) → “내가 태어난 날, NASA는 무엇을 올렸을까”(~11.24) → “NASA 우주 사진을 한국어로 읽는 도서관”(11.25~). 생일 주제가 ‘도서관’의 뜻과 잘 이어지지 않아 짧고 분명한 문구로 바꿈"
        },
        {
          "label": "4묶음 메뉴",
          "text": "오늘(오늘의 우주 · 우주 날씨) · 나의 우주(생일 우주 · 우주 타로 78장) · 천체보관소(천체 36개 · 행성·위성 11개 3D) · 묻기(출처를 붙인 우주 문서 검색) + 체험(블랙홀 관측). 상단 링크 7개와 로비 게이트 5개로 나뉘던 길을 묶고, 휴대폰은 하단 탭바 4칸"
        },
        {
          "label": "이용 흐름",
          "text": "무료 체험(생일 사진, 오늘의 우주) → 가치 인지(타로, 천체보관소, 블랙홀) → 로그인(전환 지점: 검색 하루 2회 → 3회) → 재방문(매일 08:00 메일, 친구 생일 · 캘린더 넣기)"
        },
        {
          "label": "제품 원칙",
          "text": "“사실이 신비로움이다”. APOD 첫 게시일(1995.6.16) 이전 생일은 결과를 만들지 않고 ‘현존하는 기록의 시작점’으로 안내, 천체 화면의 근거 없는 수치는 지우고 NASA·ESA 자료로 다시 대조"
        },
        {
          "label": "운영·QA",
          "text": "2026.07 보안 문제 3건 조치: Anthropic API 키 노출 · Supabase service_role 키 노출(7.11 발견, 키 폐기·재발급, 커밋 전 비밀값 검사) · 결제 없이 유료 등급 획득(등급 판정을 서버 전용 값으로 이전). 10.23 OWASP Top 10 기준 점검, 11.04 운영 JS 12개 점검에서 비밀키 0건"
        },
        {
          "label": "내 역할 · AI 분업",
          "text": "방향 결정 · 시안 선택 · 문구와 디자인 기준 · API 키 입력 · 배포 승인은 직접. 코드 구현 · 테스트 · 진단 보고는 AI 코딩 도구(Antigravity, Claude Code)와 함께."
        }
      ],
      "evidence": null,
      "categories": [
        "서비스 기획",
        "마케팅"
      ],
      "role": "기획 · 개발 · 마케팅",
      "period": "2026.05.17 ~ 운영 중",
      "outcome": [
        "국내 활성 사용자 196명 · 참여율 71.1% · 평균 참여 시간 2분 01초(GA4 2026.08.01~12.11, 전체 503명 · 12.12 확인). 10.23~11.19 28일 동안은 국내 방문자 172명 · 참여율 70.9% · 2분 07초였습니다.",
        "2026.07 보안 문제 3건(API 키 노출 2건 · 결제 없이 유료 등급 획득 1건)을 조치했고, 11.04 운영 JS 12개 점검에서 비밀키는 0건이었습니다.",
        "교사·강사 7명 중 5명이 출처 표시로 믿음이 커졌다고 답했습니다.",
        "개발 기록(커밋 · AI 대화 · 기획 문서)으로 종단적 사례연구 논문을 썼습니다(제1저자). 2026.10.21 학과 학술세미나에서 발표했고, 2026.12.04 한국콘텐츠학회논문지에 투고했습니다."
      ],
      "limitations": [
        {
          "label": "한계",
          "text": "학술제 발표(10.21)로 들어온 국내 방문 55명 중 다음 날 돌아온 사람은 1명, 매일 메일 구독은 99명 중 1명이었습니다. 재방문 장치(친구 생일 · 캘린더)는 유입보다 늦은 10.23에 붙였습니다. 5~7월 수익 모델을 바꾸며 만든 기능 상당수는 나중에 지웠습니다(7·8월 삭제 줄이 추가보다 많음). 매일 메일이 재방문을 늘리는지는 아직 검증하지 못했습니다. 최근 28일(11.14~12.11) 국내 활성 사용자는 57명입니다."
        }
      ],
      "learned": [
        {
          "label": "지우기 전에 링크를 끊는다",
          "text": "7월 노출만 막은 포털(49줄 수정)을 8.25 하루 만에 되살림"
        },
        {
          "label": "진단 먼저, 수정은 나중",
          "text": "판정 기준을 주고 AI 진단을 받은 뒤 수정 범위를 정함"
        },
        {
          "label": "유입보다 재방문",
          "text": "다음 날 재방문 1명이라는 기록으로 작업 순서를 바꿈"
        }
      ],
      "link": "https://cosmoslib.com",
      "image": {
        "src": "assets/projects/space-cover.jpg",
        "alt": "우주도서관 첫 화면: 내가 태어난 날, NASA는 무엇을 올렸을까",
        "width": 720,
        "height": 598,
        "showInDetail": false
      },
      "contentStatus": "from_docs_2026_11",
      "displayProblem": "생일 날짜로 NASA·ESA 관측 자료를 찾아보는 한국어 서비스",
      "judgmentEvidence": [
        {
          "label": "방향 전환 3번",
          "text": "우주 자료 + 타로 성찰 플랫폼(5월, 결제 실험 4종) → Etsy 판매용 생일 포스터 Birth Star(7월, 다른 포털은 지우지 않고 링크만 끊음) → 판매 실적이 나오기 전 결제 코드 2,880줄을 지우고 4포털을 무료로 복원(8.25, 커밋 10개)"
        },
        {
          "label": "AI 서비스 진단 (9.12)",
          "text": "다른 회사 LLM으로 교차 확인한 진단에서 차별성·사업성이 검증되지 않았다는 판정을 받고, 홈을 생일 입력 하나로 줄였습니다. 9.18 PRD에는 ‘포털 사이의 길’을 목표로 적었습니다."
        },
        {
          "label": "시안 3안 비교 (10.11)",
          "text": "메뉴 3안 · 홈 배치 3안 · 공통 페이지 틀을 비교해, 생일 입력을 맨 위에 두고 다른 기능을 보여 주며 바꾸는 양이 가장 적은 ‘도서관 입구형’ 홈을 골랐습니다."
        },
        {
          "label": "사용 기록 대조 (10.22)",
          "text": "GA4와 서버 기록을 맞춰 보니 가장 약한 고리는 재방문이었습니다(다음 날 재방문 1명)."
        },
        "GA4 수치는 해외 유입을 걸러 국내 실사용자 기준으로 봤습니다."
      ],
      "detailImages": [
        {
          "src": "assets/projects/space-demo-poster.jpg",
          "video": "assets/projects/space-demo.mp4",
          "webm": "assets/projects/space-demo.webm",
          "width": 1280,
          "height": 740,
          "alt": "우주도서관 시연 영상: 생일을 넣어 그날 NASA 사진과 한국어 해설을 보고, 오늘의 우주와 천체보관소를 둘러봄",
          "caption": "실제 사이트 시연(2026.11.05 녹화, 19초로 줄임: 날짜 입력은 2배·나머지는 1.25배 빠르게) · 생일 우주 → 한국어 해설 → 오늘의 우주 → 천체보관소"
        },
        {
          "src": "assets/projects/space-devices.jpg",
          "alt": "우주도서관을 노트북과 휴대폰에서 연 화면",
          "width": 960,
          "height": 600,
          "caption": "노트북 · 휴대폰 화면"
        },
        {
          "src": "assets/projects/space-seminar.jpg",
          "alt": "학과 학술세미나에서 우주도서관 사례연구를 발표하는 모습",
          "width": 1200,
          "height": 900,
          "caption": "2026.10.21 학과 학술세미나 발표 · 우주도서관 종단 사례연구(제1저자)"
        }
      ],
      "sourceNote": "우주도서관 개발 기록(2026.10.23) · 논문 원고(2026.10)·진행보고(2026.11.09) · 교사 평가 결과(2026.11.01~02) · 김시언_포트폴리오_카카오뱅크.pdf (2026.10) · 보안 3건은 사실 기준표(2026.11.06) · 노션 경험 재료·업무 기록 정리(2026.12.04) · 뤼튼 Brand Marketer 포트폴리오 PDF(2026.11.30 제출본)",
      "metrics": [
        {
          "value": "196명",
          "label": "국내 활성 사용자",
          "note": "전체 503명"
        },
        {
          "value": "71.1%",
          "label": "국내 참여율"
        },
        {
          "value": "2분 01초",
          "label": "국내 평균 참여 시간"
        }
      ],
      "metricsNote": "GA4 2026.08.01~12.11 누적(12.12 확인) · 검색 한도 수치는 서비스 화면 기준",
      "linkLabel": "cosmoslib.com",
      "cover": {
        "type": "video",
        "src": "assets/projects/space-demo.mp4",
        "webm": "assets/projects/space-demo.webm",
        "poster": "assets/projects/space-demo-poster.jpg",
        "url": "cosmoslib.com"
      },
      "intent": "영어로 된 NASA·ESA 공개 자료를 생일 날짜로 찾아보는 한국어 서비스. 우주를 좋아하는 일반인이 들어올 이유를 ‘내가 태어난 날’로 만들었습니다.",
      "basis": [
        {
          "value": "64%",
          "label": "홈 입력란 사용"
        },
        {
          "value": "51%",
          "label": "생일 제출"
        },
        {
          "value": "약 4%",
          "label": "첫 주 재방문율"
        }
      ],
      "basisNote": "GA4·서버 기록 9.1~10.21 · 국내 99명",
      "tools": [
        "React",
        "Vite",
        "Supabase",
        "Claude API",
        "GA4",
        "Claude Code",
        "Antigravity"
      ],
      "features": [
        {
          "title": "기능별 화면",
          "cols": 2,
          "ratio": "16 / 10",
          "note": "cosmoslib.com 2026.12.19 캡처 · 생일 우주 · 오늘의 우주 · 다시 오게 하는 장치는 2026.11.05 시연 영상 장면 · 그림을 누르면 크게 보입니다",
          "items": [
            {
              "label": "생일 우주",
              "text": "생일을 넣으면 그날 NASA가 올린 사진, 한국어 해설, ‘이 날의 시’가 나옵니다.",
              "image": {
                "src": "assets/projects/space-f-birthday.jpg",
                "alt": "생일 우주 결과 화면: 2000년 7월 20일 NASA 사진 ‘태양의 자기 아케이드’와 이 날의 시",
                "width": 1280,
                "height": 740
              }
            },
            {
              "label": "오늘의 우주",
              "text": "NASA가 오늘 올린 사진을 한국어 3줄 요약과 사서 해설로 읽고, 어제 · 다음 날로 넘깁니다.",
              "image": {
                "src": "assets/projects/space-f-today.jpg",
                "alt": "오늘의 우주 화면: 2026년 11월 4일 사진 ‘숨겨진 은하 아이씨 342’와 3줄 요약",
                "width": 1280,
                "height": 740
              }
            },
            {
              "label": "우주 날씨",
              "text": "NASA SDO 실시간 태양 관측 영상과 NOAA SWPC 지자기 지수(Kp)를 도시별로 봅니다.",
              "image": {
                "src": "assets/projects/space-f-weather.jpg",
                "alt": "우주 날씨 화면: 실시간 태양 관측 영상과 서울 기준 지자기 지수",
                "width": 1600,
                "height": 1000
              }
            },
            {
              "label": "우주 타로",
              "text": "생일 우주 아래에서 78장 덱으로 오늘의 카드 뽑기와 3장 스프레드를 합니다.",
              "image": {
                "src": "assets/projects/space-f-tarot.jpg",
                "alt": "생일 우주 입력 칸과 그 아래 우주 타로: 오늘의 카드 뽑기 · 3장 스프레드 · 78장 덱",
                "width": 1600,
                "height": 1000
              }
            },
            {
              "label": "천체보관소",
              "text": "NASA · ESA · SIMBAD 자료로 정리한 천체 36개를 분류 7개와 검색으로 찾습니다.",
              "image": {
                "src": "assets/projects/space-f-archive.jpg",
                "alt": "천체보관소 목록: 전체 36개, 행성·왜소행성 · 위성 · 성운 · 항성 · 외계행성 · 은하 · 블랙홀 분류",
                "width": 1600,
                "height": 1000
              }
            },
            {
              "label": "천체 기록",
              "text": "천체마다 거리 · 별자리 · 공식 명칭 · 출처를 적고, 같은 분류의 천체로 이어 줍니다.",
              "image": {
                "src": "assets/projects/space-f-object.jpg",
                "alt": "천체 기록 화면: 솜브레로 은하, 약 3,000만 광년, 출처 NASA Hubble Messier Catalog",
                "width": 1600,
                "height": 1000
              }
            },
            {
              "label": "묻기",
              "text": "질문하면 NASA · ESA 문서를 근거로 출처와 함께 답합니다. 하루 2회, 로그인하면 3회.",
              "image": {
                "src": "assets/projects/space-f-ask.jpg",
                "alt": "묻기 화면: 질문 입력 칸, 추천 질문, 기초 어휘집, 사서 노트",
                "width": 1600,
                "height": 1000
              }
            },
            {
              "label": "블랙홀 관측",
              "text": "빛이 휘는 경로를 계산해 그린 블랙홀을 돌려 보고, 전파 · 가시광 · X선으로 바꿔 봅니다.",
              "image": {
                "src": "assets/projects/space-f-blackhole.jpg",
                "alt": "블랙홀 관측 화면: 빛이 휘어 보이는 블랙홀과 전파 · 가시광 · X선 전환 버튼",
                "width": 1600,
                "height": 1000
              }
            },
            {
              "label": "다시 오게 하는 장치",
              "text": "결과 화면에 친구에게 보내기 · 이미지로 저장 · 생일 캘린더에 넣기 · 친구 생일 넣어 보기를 붙였습니다(10.23).",
              "image": {
                "src": "assets/projects/space-f-return.jpg",
                "alt": "생일 우주 결과 아래: 친구에게 보내기, 이미지로 저장, 생일 캘린더에 넣기, 친구 생일도 넣어 보기",
                "width": 1280,
                "height": 740
              }
            },
            {
              "label": "휴대폰 화면",
              "text": "휴대폰에서는 아래 탭바 4칸(오늘 · 생일 우주 · 천체보관소 · 묻기)으로 옮겨 다닙니다.",
              "fit": "contain",
              "image": {
                "src": "assets/projects/space-f-mobile.jpg",
                "alt": "휴대폰 첫 화면: 생일 입력 칸과 아래 탭바 4칸",
                "width": 780,
                "height": 1560
              }
            }
          ]
        }
      ],
      "charts": [
        {
          "section": "judgment",
          "type": "funnel",
          "title": "생일 입력까지는 절반이 오고, 첫 주에 다시 온 사람은 약 4%",
          "items": [
            {
              "label": "방문",
              "value": 100,
              "display": "99명"
            },
            {
              "label": "홈 입력란 사용",
              "value": 64,
              "display": "64%"
            },
            {
              "label": "생일 제출",
              "value": 51,
              "display": "51%"
            },
            {
              "label": "첫 주 재방문",
              "value": 4,
              "display": "약 4%",
              "hi": true
            }
          ],
          "note": "GA4 · 서버 기록 대조, 2026.09.01~10.21 국내 방문자 99명 기준"
        },
        {
          "section": "build",
          "type": "ring",
          "title": "커밋 301개 중 205개를 AI 코딩 도구와 함께 작성",
          "part": 205,
          "total": 301,
          "partLabel": "AI 공동작성 커밋",
          "totalLabel": "전체 커밋",
          "lines": [
            "205 / 301개",
            "2026.05.27~11.24"
          ],
          "note": "GitHub 커밋 기록의 Co-Authored-By 기준 · 2026.12.12 확인"
        },
        {
          "section": "result",
          "type": "bars",
          "wide": false,
          "title": "생일 페이지 조회가 메인의 3.4배",
          "unit": "회",
          "items": [
            {
              "label": "생일 페이지 2개",
              "value": 676,
              "hi": true
            },
            {
              "label": "메인",
              "value": 196
            }
          ],
          "note": "GA4 2026.10.23~11.19"
        },
        {
          "section": "result",
          "type": "bars",
          "wide": false,
          "title": "이탈률은 생일 페이지가 메인보다 낮음",
          "unit": "%",
          "max": 100,
          "items": [
            {
              "label": "생일 페이지 1",
              "value": 16.7,
              "hi": true
            },
            {
              "label": "생일 페이지 2",
              "value": 19.6,
              "hi": true
            },
            {
              "label": "메인",
              "value": 53.2
            }
          ],
          "note": "GA4 2026.10.23~11.19 · 낮을수록 머문 것"
        },
        {
          "section": "result",
          "type": "ring",
          "title": "처음 들어온 사람의 42.7%가 구글 검색으로",
          "part": 102,
          "total": 239,
          "partLabel": "구글 검색 첫 유입",
          "totalLabel": "전체 활성 사용자",
          "lines": [
            "102 / 239명",
            "2026.10.23~11.19"
          ],
          "note": "GA4 첫 사용자 소스 기준(해외 포함)"
        },
        {
          "section": "result",
          "type": "bullet",
          "title": "교사·강사 7명 평가: 시각 정보 4.43 · 신뢰 1.86",
          "max": 5,
          "maxLabel": "5점",
          "items": [
            {
              "label": "시각 정보",
              "value": 4.43,
              "hi": true
            },
            {
              "label": "종합",
              "value": 3.57
            },
            {
              "label": "만든 곳의 신뢰",
              "value": 1.86
            }
          ],
          "note": "MARS 5점 척도 · 2026.11.1~2",
          "wide": false
        }
      ]
    },
    {
      "id": "ocm",
      "name": "OCM",
      "desc": "공식 인스타그램 팔로워 727명(목표 200명), 치지직 시청자 수를 5일간 모아 KPI를 점유율로 재설계",
      "tags": "오버워치 크리에이터 매거진 인스타그램 카드뉴스 릴스 KPI",
      "problem": [
        "OCM 시즌3(오버워치 크리에이터 대회). 2020년 시즌1·2 생방송 평균 시청자는 216명 → 176명이었고, 시즌3 목표는 300명이었습니다.",
        "2020년 시즌2 이후 멈춘 대회라 알릴 채널이 없었습니다. SNS 홍보·마케팅과 데이터를 맡아 공식 인스타그램을 열고 운영해야 했습니다(제안서상 팔로워 목표 200명)."
      ],
      "approach": [
        {
          "label": "인스타그램",
          "text": "@ocm.magazine(OCM = Overwatch Creator Magazine) 개설·운영"
        },
        {
          "label": "편성",
          "text": "월·수·금 고정 콘텐츠(‘게임 산업·생태계’ 주간 콘텐츠) + 화·목·토 오버워치 카드뉴스·릴스 · 모집 포스터"
        },
        {
          "label": "제작",
          "text": "카드뉴스 7단계 중 4단계를 자동으로 돌리는 반자동 파이프라인(카드뉴스 자동화 참고)"
        },
        {
          "label": "메이플 스타일 프사 시리즈",
          "text": "디스코드로 친구와 게임하는 사람을 대상으로, 포지션별 영웅을 묶은 프로필 사진 시리즈. 1편 반응을 보고 돌격 · 서브딜러 · 메인딜러 3편을 더 만들어 참가자 모집 기간에 맞춰 게시(2026.10.28~11.21). 원본 요청이 늘자 댓글을 달면 원본 링크가 가는 Littly 자동 DM을 연결"
        },
        {
          "label": "대시보드",
          "text": "Meta 데이터와 Littly DM 기록을 합쳐 직접 만듦. 지표 7개를 게시물별 · 주별 · 시리즈별로 보고, 내보낼 때마다 지난 값과 비교"
        },
        {
          "label": "공유.zip 정보 정리 시리즈",
          "text": "Meta CSV로 시리즈별 성과를 비교하고, 같은 형식을 이어서 게시(2026.10.15~11.19)"
        },
        {
          "label": "협찬 제안서",
          "text": "A4 18쪽 작성에 참여. 크리에이터의 기존 스폰서와 겹치지 않게 배너 위치를 조율하고, 게임사 2곳(10/20) → 게이밍 기어(10/26~) → 푸드(11/2~) 순서로 발송. 조위(ZOWIE) · OBSBOT · Clove가 협찬"
        }
      ],
      "evidence": null,
      "categories": [
        "마케팅"
      ],
      "role": "SNS 홍보·마케팅 · 데이터",
      "period": "2026 시즌3",
      "outcome": [
        "조회 518,220회 · 도달 315,202 · 공유 20,319회 · 저장 4,894회 · 게시물 53개(2026.10.15~12.11, 12.12 내보내기).",
        "협찬 제안서(A4 18쪽)를 게임사 · 게이밍 기어 · 푸드 순서로 보내 조위(ZOWIE) · OBSBOT · Clove의 협찬을 받았습니다.",
        "메이플 스타일 프사 4편: 조회 185,998회 · 공유 12,016회.",
        "11.29 비교 뒤 공유형 콘텐츠 비중을 늘렸습니다.",
        "가장 많이 본 게시물은 「OCM 시즌3 팀원 크리에이터 30인 확정」(12.06, 조회 94,013회)입니다."
      ],
      "link": "https://www.instagram.com/ocm.magazine/",
      "image": {
        "src": "assets/projects/ocm-logo.jpg",
        "alt": "OCM 로고",
        "width": 216,
        "height": 216,
        "fit": "scale-down",
        "bg": "#CCCCCC",
        "showInDetail": false
      },
      "contentStatus": "from_portfolio_2026_10",
      "displayProblem": "공식 인스타그램 팔로워 727명(목표 200명), 치지직 시청자 수를 5일간 모아 KPI를 점유율로 재설계",
      "judgmentEvidence": [
        "요일 · 시간대마다 시청자 차이가 커서, 목표를 평균 시청자 수(S2 대비 +70%인 300명)에서 카테고리 점유율로 바꿨습니다: 드래프트(12/13 18시) 60%, 본대회(12/19~20 14시) 50%."
      ],
      "detailImages": [
        {
          "src": "assets/projects/ocm-maple-support.jpg",
          "alt": "메이플 스타일 오버워치 프로필 사진 시리즈 1편: 지원 영웅 16명 게시물 화면",
          "width": 1280,
          "height": 800,
          "caption": "메이플 스타일 프사 1편 · 지원 영웅 16명 · 10.28"
        },
        {
          "src": "assets/projects/ocm-maple-tank.jpg",
          "alt": "메이플 스타일 오버워치 프로필 사진 시리즈 2편: 돌격 영웅 15명 게시물 화면",
          "width": 1280,
          "height": 800,
          "caption": "메이플 스타일 프사 2편 · 돌격 영웅 15명 · 11.17"
        },
        {
          "src": "assets/projects/ocm-maple-sub.jpg",
          "alt": "메이플 스타일 오버워치 프로필 사진 시리즈 3편: 서브딜러 11명 게시물 화면",
          "width": 1280,
          "height": 800,
          "caption": "메이플 스타일 프사 3편 · 서브딜러 11명 · 11.19"
        },
        {
          "src": "assets/projects/ocm-maple-main.jpg",
          "alt": "메이플 스타일 오버워치 프로필 사진 시리즈 4편: 메인딜러 12명 게시물 화면",
          "width": 1280,
          "height": 800,
          "caption": "메이플 스타일 프사 4편 · 메인딜러 12명 · 11.21"
        },
        {
          "src": "assets/projects/ocm-dashboard-summary.jpg",
          "alt": "직접 만든 OCM 인스타 대시보드 요약(12.12): 조회 518,220 · 도달 315,202 · 좋아요 8,039 · 공유 20,319 · 저장 4,894 · 댓글 6,034 · 팔로우 673 · 팔로워 727",
          "width": 1600,
          "height": 350,
          "caption": "직접 만든 인스타 대시보드 · 지표 7개(10/15~12/11, 12/12 내보내기, 11/29 대비 증가분)"
        },
        {
          "src": "assets/projects/ocm-dashboard-top12.jpg",
          "alt": "대시보드의 게시물 순위 TOP 12(12.12): 1위 OCM 시즌3 팀원 30인 확정, 2~5위 메이플 프사 4편",
          "width": 1600,
          "height": 915,
          "caption": "게시물 순위 TOP 12(조회, 12/12) · 1위 팀원 30인 확정 · 2~5위 프사 4편",
          "wide": true
        },
        {
          "src": "assets/projects/ocm-card-pcspec.jpg",
          "alt": "카드뉴스 표지 「피방 첫판 렉, PC 사양 탓일까요?」",
          "width": 800,
          "height": 1000,
          "caption": "정보 카드뉴스 · 피방 첫판 렉, PC 사양 탓일까요?"
        },
        {
          "src": "assets/projects/ocm-proposal-2.jpg",
          "alt": "협찬 제안서 본문: 대회 개요와 한눈에 보는 제안",
          "width": 777,
          "height": 1100,
          "caption": "협찬 제안서(A4 18쪽 중 2쪽, 회사명 가림)"
        },
        {
          "src": "assets/projects/ocm-proposal-3.jpg",
          "alt": "협찬 제안서 본문: 성과 측정과 보고",
          "width": 777,
          "height": 1100
        }
      ],
      "sourceNote": "김시언_포트폴리오_카카오뱅크.pdf (2026.10) · 노션 경험 재료·업무 기록 정리(2026.12.04) · 뤼튼 Brand Marketer 포트폴리오 PDF(2026.11.30 제출본)",
      "metrics": [
        {
          "value": "727명",
          "label": "팔로워",
          "note": "목표 200명 · 12.12"
        },
        {
          "value": "518,220회",
          "label": "조회",
          "note": "게시물 53개 · 10.15~12.11"
        },
        {
          "value": "20,319회",
          "label": "공유",
          "note": "10.15~12.11"
        },
        {
          "value": "83.5%",
          "label": "자동 DM 링크 클릭",
          "note": "프사 시리즈 3,365건 중"
        }
      ],
      "metricsNote": "Meta Business Suite CSV 2026.12.12 10:12 내보내기 · 팔로워는 같은 시각 프로필 · Littly DM 기록",
      "linkLabel": "@ocm.magazine",
      "cover": {
        "type": "book",
        "pages": [
          "assets/projects/ocm-book/p000.webp",
          "assets/projects/ocm-book/p001.webp",
          "assets/projects/ocm-book/p002.webp",
          "assets/projects/ocm-book/p003.webp",
          "assets/projects/ocm-book/p004.webp",
          "assets/projects/ocm-book/p005.webp",
          "assets/projects/ocm-book/p006.webp",
          "assets/projects/ocm-book/p007.webp",
          "assets/projects/ocm-book/p008.webp",
          "assets/projects/ocm-book/p009.webp",
          "assets/projects/ocm-book/p010.webp",
          "assets/projects/ocm-book/p011.webp",
          "assets/projects/ocm-book/p012.webp",
          "assets/projects/ocm-book/p013.webp",
          "assets/projects/ocm-book/p014.webp",
          "assets/projects/ocm-book/p015.webp",
          "assets/projects/ocm-book/p016.webp",
          "assets/projects/ocm-book/p017.webp",
          "assets/projects/ocm-book/p018.webp",
          "assets/projects/ocm-book/p019.webp",
          "assets/projects/ocm-book/p020.webp",
          "assets/projects/ocm-book/p021.webp",
          "assets/projects/ocm-book/p022.webp",
          "assets/projects/ocm-book/p023.webp",
          "assets/projects/ocm-book/p024.webp",
          "assets/projects/ocm-book/p025.webp",
          "assets/projects/ocm-book/p026.webp",
          "assets/projects/ocm-book/p027.webp",
          "assets/projects/ocm-book/p028.webp",
          "assets/projects/ocm-book/p029.webp",
          "assets/projects/ocm-book/p030.webp",
          "assets/projects/ocm-book/p031.webp",
          "assets/projects/ocm-book/p032.webp",
          "assets/projects/ocm-book/p033.webp",
          "assets/projects/ocm-book/p034.webp",
          "assets/projects/ocm-book/p035.webp",
          "assets/projects/ocm-book/p036.webp",
          "assets/projects/ocm-book/p037.webp",
          "assets/projects/ocm-book/p038.webp",
          "assets/projects/ocm-book/p039.webp",
          "assets/projects/ocm-book/p040.webp",
          "assets/projects/ocm-book/p041.webp",
          "assets/projects/ocm-book/p042.webp",
          "assets/projects/ocm-book/p043.webp",
          "assets/projects/ocm-book/p044.webp",
          "assets/projects/ocm-book/p045.webp",
          "assets/projects/ocm-book/p046.webp",
          "assets/projects/ocm-book/p047.webp",
          "assets/projects/ocm-book/p048.webp",
          "assets/projects/ocm-book/p049.webp",
          "assets/projects/ocm-book/p050.webp",
          "assets/projects/ocm-book/p051.webp",
          "assets/projects/ocm-book/p052.webp",
          "assets/projects/ocm-book/p053.webp",
          "assets/projects/ocm-book/p054.webp",
          "assets/projects/ocm-book/p055.webp",
          "assets/projects/ocm-book/p056.webp",
          "assets/projects/ocm-book/p057.webp",
          "assets/projects/ocm-book/p058.webp",
          "assets/projects/ocm-book/p059.webp",
          "assets/projects/ocm-book/p060.webp",
          "assets/projects/ocm-book/p061.webp",
          "assets/projects/ocm-book/p062.webp",
          "assets/projects/ocm-book/p063.webp",
          "assets/projects/ocm-book/p064.webp",
          "assets/projects/ocm-book/p065.webp",
          "assets/projects/ocm-book/p066.webp",
          "assets/projects/ocm-book/p067.webp",
          "assets/projects/ocm-book/p068.webp",
          "assets/projects/ocm-book/p069.webp",
          "assets/projects/ocm-book/p070.webp",
          "assets/projects/ocm-book/p071.webp",
          "assets/projects/ocm-book/p072.webp",
          "assets/projects/ocm-book/p073.webp",
          "assets/projects/ocm-book/p074.webp",
          "assets/projects/ocm-book/p075.webp",
          "assets/projects/ocm-book/p076.webp",
          "assets/projects/ocm-book/p077.webp",
          "assets/projects/ocm-book/p078.webp",
          "assets/projects/ocm-book/p079.webp",
          "assets/projects/ocm-book/p080.webp",
          "assets/projects/ocm-book/p081.webp",
          "assets/projects/ocm-book/p082.webp",
          "assets/projects/ocm-book/p083.webp",
          "assets/projects/ocm-book/p084.webp",
          "assets/projects/ocm-book/p085.webp",
          "assets/projects/ocm-book/p086.webp",
          "assets/projects/ocm-book/p087.webp",
          "assets/projects/ocm-book/p088.webp",
          "assets/projects/ocm-book/p089.webp",
          "assets/projects/ocm-book/p090.webp",
          "assets/projects/ocm-book/p091.webp",
          "assets/projects/ocm-book/p092.webp",
          "assets/projects/ocm-book/p093.webp",
          "assets/projects/ocm-book/p094.webp",
          "assets/projects/ocm-book/p095.webp",
          "assets/projects/ocm-book/p096.webp",
          "assets/projects/ocm-book/p097.webp",
          "assets/projects/ocm-book/p098.webp",
          "assets/projects/ocm-book/p099.webp",
          "assets/projects/ocm-book/p100.webp",
          "assets/projects/ocm-book/p101.webp",
          "assets/projects/ocm-book/p102.webp",
          "assets/projects/ocm-book/p103.webp",
          "assets/projects/ocm-book/p104.webp",
          "assets/projects/ocm-book/p105.webp",
          "assets/projects/ocm-book/p106.webp",
          "assets/projects/ocm-book/p107.webp",
          "assets/projects/ocm-book/p108.webp",
          "assets/projects/ocm-book/p109.webp",
          "assets/projects/ocm-book/p110.webp",
          "assets/projects/ocm-book/p111.webp",
          "assets/projects/ocm-book/p112.webp",
          "assets/projects/ocm-book/p113.webp",
          "assets/projects/ocm-book/p114.webp",
          "assets/projects/ocm-book/p115.webp",
          "assets/projects/ocm-book/p116.webp",
          "assets/projects/ocm-book/p117.webp",
          "assets/projects/ocm-book/p118.webp",
          "assets/projects/ocm-book/p119.webp",
          "assets/projects/ocm-book/p120.webp",
          "assets/projects/ocm-book/p121.webp",
          "assets/projects/ocm-book/p122.webp",
          "assets/projects/ocm-book/p123.webp",
          "assets/projects/ocm-book/p124.webp",
          "assets/projects/ocm-book/p125.webp",
          "assets/projects/ocm-book/p126.webp",
          "assets/projects/ocm-book/p127.webp",
          "assets/projects/ocm-book/p128.webp",
          "assets/projects/ocm-book/p129.webp",
          "assets/projects/ocm-book/p130.webp",
          "assets/projects/ocm-book/p131.webp",
          "assets/projects/ocm-book/p132.webp",
          "assets/projects/ocm-book/p133.webp",
          "assets/projects/ocm-book/p134.webp",
          "assets/projects/ocm-book/p135.webp",
          "assets/projects/ocm-book/p136.webp",
          "assets/projects/ocm-book/p137.webp",
          "assets/projects/ocm-book/p138.webp",
          "assets/projects/ocm-book/p139.webp",
          "assets/projects/ocm-book/p140.webp",
          "assets/projects/ocm-book/p141.webp",
          "assets/projects/ocm-book/p142.webp",
          "assets/projects/ocm-book/p143.webp",
          "assets/projects/ocm-book/p144.webp",
          "assets/projects/ocm-book/p145.webp",
          "assets/projects/ocm-book/p146.webp",
          "assets/projects/ocm-book/p147.webp",
          "assets/projects/ocm-book/p148.webp",
          "assets/projects/ocm-book/p149.webp",
          "assets/projects/ocm-book/p150.webp",
          "assets/projects/ocm-book/p151.webp",
          "assets/projects/ocm-book/p152.webp",
          "assets/projects/ocm-book/p153.webp",
          "assets/projects/ocm-book/p154.webp",
          "assets/projects/ocm-book/p155.webp",
          "assets/projects/ocm-book/p156.webp",
          "assets/projects/ocm-book/p157.webp",
          "assets/projects/ocm-book/p158.webp",
          "assets/projects/ocm-book/p159.webp",
          "assets/projects/ocm-book/p160.webp",
          "assets/projects/ocm-book/p161.webp",
          "assets/projects/ocm-book/p162.webp",
          "assets/projects/ocm-book/p163.webp",
          "assets/projects/ocm-book/p164.webp",
          "assets/projects/ocm-book/p165.webp",
          "assets/projects/ocm-book/p166.webp",
          "assets/projects/ocm-book/p167.webp",
          "assets/projects/ocm-book/p168.webp",
          "assets/projects/ocm-book/p169.webp",
          "assets/projects/ocm-book/p170.webp",
          "assets/projects/ocm-book/p171.webp",
          "assets/projects/ocm-book/p172.webp",
          "assets/projects/ocm-book/p173.webp",
          "assets/projects/ocm-book/p174.webp",
          "assets/projects/ocm-book/p175.webp",
          "assets/projects/ocm-book/p176.webp",
          "assets/projects/ocm-book/p177.webp",
          "assets/projects/ocm-book/p178.webp",
          "assets/projects/ocm-book/p179.webp",
          "assets/projects/ocm-book/p180.webp",
          "assets/projects/ocm-book/p181.webp",
          "assets/projects/ocm-book/p182.webp",
          "assets/projects/ocm-book/p183.webp",
          "assets/projects/ocm-book/p184.webp",
          "assets/projects/ocm-book/p185.webp",
          "assets/projects/ocm-book/p186.webp",
          "assets/projects/ocm-book/p187.webp",
          "assets/projects/ocm-book/p188.webp",
          "assets/projects/ocm-book/p189.webp",
          "assets/projects/ocm-book/p190.webp",
          "assets/projects/ocm-book/p191.webp",
          "assets/projects/ocm-book/p192.webp",
          "assets/projects/ocm-book/p193.webp",
          "assets/projects/ocm-book/p194.webp",
          "assets/projects/ocm-book/p195.webp",
          "assets/projects/ocm-book/p196.webp",
          "assets/projects/ocm-book/p197.webp",
          "assets/projects/ocm-book/p198.webp",
          "assets/projects/ocm-book/p199.webp",
          "assets/projects/ocm-book/p200.webp",
          "assets/projects/ocm-book/p201.webp",
          "assets/projects/ocm-book/p202.webp",
          "assets/projects/ocm-book/p203.webp",
          "assets/projects/ocm-book/p204.webp",
          "assets/projects/ocm-book/p205.webp",
          "assets/projects/ocm-book/p206.webp",
          "assets/projects/ocm-book/p207.webp",
          "assets/projects/ocm-book/p208.webp",
          "assets/projects/ocm-book/p209.webp",
          "assets/projects/ocm-book/p210.webp",
          "assets/projects/ocm-book/p211.webp",
          "assets/projects/ocm-book/p212.webp",
          "assets/projects/ocm-book/p213.webp",
          "assets/projects/ocm-book/p214.webp",
          "assets/projects/ocm-book/p215.webp",
          "assets/projects/ocm-book/p216.webp",
          "assets/projects/ocm-book/p217.webp",
          "assets/projects/ocm-book/p218.webp",
          "assets/projects/ocm-book/p219.webp",
          "assets/projects/ocm-book/p220.webp",
          "assets/projects/ocm-book/p221.webp",
          "assets/projects/ocm-book/p222.webp",
          "assets/projects/ocm-book/p223.webp",
          "assets/projects/ocm-book/p224.webp",
          "assets/projects/ocm-book/p225.webp",
          "assets/projects/ocm-book/p226.webp",
          "assets/projects/ocm-book/p227.webp",
          "assets/projects/ocm-book/p228.webp",
          "assets/projects/ocm-book/p229.webp",
          "assets/projects/ocm-book/p230.webp",
          "assets/projects/ocm-book/p231.webp",
          "assets/projects/ocm-book/p232.webp",
          "assets/projects/ocm-book/p233.webp",
          "assets/projects/ocm-book/p234.webp",
          "assets/projects/ocm-book/p235.webp",
          "assets/projects/ocm-book/p236.webp",
          "assets/projects/ocm-book/p237.webp",
          "assets/projects/ocm-book/p238.webp",
          "assets/projects/ocm-book/p239.webp",
          "assets/projects/ocm-book/p240.webp",
          "assets/projects/ocm-book/p241.webp",
          "assets/projects/ocm-book/p242.webp",
          "assets/projects/ocm-book/p243.webp",
          "assets/projects/ocm-book/p244.webp",
          "assets/projects/ocm-book/p245.webp",
          "assets/projects/ocm-book/p246.webp",
          "assets/projects/ocm-book/p247.webp",
          "assets/projects/ocm-book/p248.webp",
          "assets/projects/ocm-book/p249.webp",
          "assets/projects/ocm-book/p250.webp",
          "assets/projects/ocm-book/p251.webp",
          "assets/projects/ocm-book/p252.webp",
          "assets/projects/ocm-book/p253.webp",
          "assets/projects/ocm-book/p254.webp",
          "assets/projects/ocm-book/p255.webp",
          "assets/projects/ocm-book/p256.webp",
          "assets/projects/ocm-book/p257.webp",
          "assets/projects/ocm-book/p258.webp",
          "assets/projects/ocm-book/p259.webp",
          "assets/projects/ocm-book/p260.webp",
          "assets/projects/ocm-book/p261.webp",
          "assets/projects/ocm-book/p262.webp",
          "assets/projects/ocm-book/p263.webp",
          "assets/projects/ocm-book/p264.webp",
          "assets/projects/ocm-book/p265.webp",
          "assets/projects/ocm-book/p266.webp",
          "assets/projects/ocm-book/p267.webp",
          "assets/projects/ocm-book/p268.webp",
          "assets/projects/ocm-book/p269.webp",
          "assets/projects/ocm-book/p270.webp",
          "assets/projects/ocm-book/p271.webp",
          "assets/projects/ocm-book/p272.webp",
          "assets/projects/ocm-book/p273.webp",
          "assets/projects/ocm-book/p274.webp",
          "assets/projects/ocm-book/p275.webp",
          "assets/projects/ocm-book/p276.webp",
          "assets/projects/ocm-book/p277.webp",
          "assets/projects/ocm-book/p278.webp",
          "assets/projects/ocm-book/p279.webp",
          "assets/projects/ocm-book/p280.webp",
          "assets/projects/ocm-book/p281.webp",
          "assets/projects/ocm-book/p282.webp",
          "assets/projects/ocm-book/p283.webp",
          "assets/projects/ocm-book/p284.webp",
          "assets/projects/ocm-book/p285.webp",
          "assets/projects/ocm-book/p286.webp",
          "assets/projects/ocm-book/p287.webp",
          "assets/projects/ocm-book/p288.webp",
          "assets/projects/ocm-book/p289.webp",
          "assets/projects/ocm-book/p290.webp",
          "assets/projects/ocm-book/p291.webp",
          "assets/projects/ocm-book/p292.webp",
          "assets/projects/ocm-book/p293.webp",
          "assets/projects/ocm-book/p294.webp",
          "assets/projects/ocm-book/p295.webp",
          "assets/projects/ocm-book/p296.webp",
          "assets/projects/ocm-book/p297.webp",
          "assets/projects/ocm-book/p298.webp",
          "assets/projects/ocm-book/p299.webp",
          "assets/projects/ocm-book/p300.webp",
          "assets/projects/ocm-book/p301.webp",
          "assets/projects/ocm-book/p302.webp",
          "assets/projects/ocm-book/p303.webp",
          "assets/projects/ocm-book/p304.webp",
          "assets/projects/ocm-book/p305.webp",
          "assets/projects/ocm-book/p306.webp",
          "assets/projects/ocm-book/p307.webp",
          "assets/projects/ocm-book/p308.webp",
          "assets/projects/ocm-book/p309.webp",
          "assets/projects/ocm-book/p310.webp",
          "assets/projects/ocm-book/p311.webp"
        ],
        "stops": [
          1,
          35,
          59,
          185
        ],
        "markImage": "assets/projects/ocm-logo.jpg",
        "caption": "게시한 카드뉴스 46세트 · 291장 · 2026.10.15~12.11"
      },
      "learned": [
        {
          "label": "퍼짐과 행동은 따로 본다",
          "text": "게시물에서 생긴 팔로우의 75.5%가 받아 갈 것이 있는 프사 4편에서 나왔음"
        }
      ],
      "intent": "2020년 시즌2 이후 멈췄던 대회를 알릴 채널로 공식 인스타그램을 열고, 시청자 목표를 시간대 데이터로 다시 세웠습니다.",
      "basis": [
        {
          "value": "600 → 8,000명",
          "label": "같은 금요일 14시 → 22시 시청자"
        },
        {
          "value": "300명",
          "label": "기존 목표: 평균 시청자(S2 대비 +70%)"
        },
        {
          "value": "60% · 50%",
          "label": "새 목표: 드래프트 · 본대회 카테고리 점유율"
        }
      ],
      "basisNote": "치지직 오버워치 카테고리 · 2026.9.9~9.13 직접 수집",
      "tools": [
        "Meta Business Suite",
        "Littly 자동 DM",
        "ChatGPT · Manus",
        "Higgsfield",
        "Claude Code",
        "Figma"
      ],
      "features": [
        {
          "title": "콘텐츠 종류별 표지",
          "cols": 3,
          "ratio": "4 / 5",
          "note": "@ocm.magazine 게시물 표지 · 그림을 누르면 크게 보입니다",
          "items": [
            {
              "label": "주간 소식",
              "text": "「이번 주 알아둘 것.zip」 Vol.01 · 5시즌 2주 차 변경점",
              "image": {
                "src": "assets/projects/ocm-book/p003.webp",
                "alt": "카드뉴스 표지 「5시즌 2주 차, 달라진 것 이것만 기억하세요!」",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "입문 가이드",
              "text": "「시작 전에 딱 이것만」 Vol.03 · 영웅 고르는 법",
              "image": {
                "src": "assets/projects/ocm-book/p029.webp",
                "alt": "카드뉴스 표지 「오버워치 처음인데, 영웅은 어떻게 고르나요?」",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "장인大백과사전",
              "text": "크리에이터 한 명을 옛 책 형식으로 소개 · 겐지 장인 신속 편",
              "image": {
                "src": "assets/projects/ocm-book/p223.webp",
                "alt": "카드뉴스 표지 「그 시절, 바람과 함께 사라진 겐지 장인 신속」",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "저장형 정보",
              "text": "워크샵 코드 6개 · 전체 31개는 댓글을 남기면 DM으로",
              "image": {
                "src": "assets/projects/ocm-book/p129.webp",
                "alt": "카드뉴스 표지 「저장해 두고 쓰는 워크샵 코드 6개」",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "프사 시리즈 마지막 장",
              "text": "「마음에 드는 프사, 댓글 하나면 DM으로」 · 자동 DM으로 원본 전달",
              "image": {
                "src": "assets/projects/ocm-book/p076.webp",
                "alt": "메이플 스타일 프사 시리즈 마지막 장: 마음에 드는 프사, 댓글 하나면 DM으로. 정사각형 원본 17장을 보내 드려요",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "참가자 모집",
              "text": "OCM 시즌3 크리에이터 모집 · 신청 11.16~11.27",
              "image": {
                "src": "assets/projects/ocm-book/p177.webp",
                "alt": "OCM 시즌3 참가자 모집 포스터: 크리에이터를 모집합니다, 신청 11.16~11.27",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "참가 크리에이터 확정",
              "text": "팀장 6명 · 돌격 · 공격 · 지원 명단 공개",
              "image": {
                "src": "assets/projects/ocm-book/p289.webp",
                "alt": "OCM 시즌3 참가 크리에이터 확정: 팀장 6명",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "협찬 이벤트",
              "text": "OBSBOT 협찬 스토리 응원 이벤트 · 12.13 드래프트 방송~12.20",
              "image": {
                "src": "assets/projects/ocm-book/p301.webp",
                "alt": "OBSBOT 협찬 스토리 응원 이벤트 안내: OBSBOT Tiny 3 Lite 1명",
                "width": 600,
                "height": 750
              }
            },
            {
              "label": "중계 안내",
              "text": "경매 드래프트 12.13(일) 18:00 · 치지직 · 유튜브",
              "image": {
                "src": "assets/projects/ocm-book/p304.webp",
                "alt": "OCM 시즌3 중계 안내: 12.13 18:00 경매 드래프트, 네이버 치지직과 유튜브",
                "width": 600,
                "height": 750
              }
            }
          ]
        }
      ],
      "charts": [
        {
          "section": "judgment",
          "type": "columns",
          "title": "요일마다 4,000~10,000명, 2.5배 차이",
          "unit": "명",
          "items": [
            {
              "label": "9/9 수",
              "value": 6000
            },
            {
              "label": "9/10 목",
              "value": 9800
            },
            {
              "label": "9/11 금",
              "value": 8000
            },
            {
              "label": "9/12 토",
              "value": 4000
            },
            {
              "label": "9/13 일",
              "value": 10000,
              "hi": true
            }
          ],
          "note": "치지직 오버워치 카테고리 22시 시청자, 2026.9.9~9.13 직접 수집 · 9/13은 대회일"
        },
        {
          "section": "judgment",
          "type": "dumbbell",
          "title": "같은 금요일, 14시 600명 · 22시 8,000명",
          "unit": "명",
          "min": 0,
          "max": 10000,
          "a": {
            "label": "14시",
            "value": 600
          },
          "b": {
            "label": "22시",
            "value": 8000,
            "hi": true
          },
          "note": "치지직 오버워치 카테고리 · 2026.9.11"
        },
        {
          "section": "result",
          "type": "goal",
          "title": "팔로워 727명, 목표 200명의 3.6배",
          "label": "팔로워",
          "value": 727,
          "display": "727명",
          "goal": 200,
          "goalLabel": "목표 200명",
          "note": "인스타그램 @ocm.magazine · 2026.12.12"
        },
        {
          "section": "result",
          "type": "columns",
          "title": "게시한 주별 조회: 11월 셋째 주 게시물이 가장 많음",
          "unit": "회",
          "items": [
            {
              "label": "10/12",
              "value": 5413
            },
            {
              "label": "10/19",
              "value": 10176
            },
            {
              "label": "10/26",
              "value": 45464
            },
            {
              "label": "11/2",
              "value": 43403
            },
            {
              "label": "11/9",
              "value": 15573
            },
            {
              "label": "11/16",
              "value": 210431,
              "hi": true
            },
            {
              "label": "11/23",
              "value": 63104
            },
            {
              "label": "11/30",
              "value": 113811
            },
            {
              "label": "12/7",
              "value": 10845
            }
          ],
          "note": "게시물 53개의 누적 조회를 게시한 주(월요일 시작)로 묶음 · 마지막 주는 12.11까지 · Meta 12.12 내보내기"
        },
        {
          "section": "result",
          "type": "bars",
          "title": "시리즈별 게시물당 평균 조회",
          "unit": "회",
          "items": [
            {
              "label": "메이플 프사",
              "value": 46500,
              "hi": true
            },
            {
              "label": "OCM 시즌3",
              "value": 12850
            },
            {
              "label": "정보",
              "value": 12281
            },
            {
              "label": "장인대백과사전",
              "value": 4776
            },
            {
              "label": "소식",
              "value": 4455
            },
            {
              "label": "입문",
              "value": 1218
            }
          ],
          "note": "Meta 12.12 내보내기 · 정보 = 워크샵 코드 등"
        },
        {
          "section": "result",
          "type": "waffle",
          "title": "게시물에서 생긴 팔로우의 75.5%가 프사 4편에서",
          "part": 508,
          "total": 673,
          "unit": "명",
          "partLabel": "프사 4편에서 생긴 팔로우",
          "totalLabel": "게시물 전체 팔로우",
          "note": "Meta 12.12 내보내기"
        },
        {
          "section": "result",
          "type": "ring",
          "title": "자동 DM 3,365건 중 링크 클릭 2,811회",
          "part": 2811,
          "total": 3365,
          "partLabel": "링크 클릭",
          "totalLabel": "자동 DM",
          "lines": [
            "2,811 / 3,365",
            "프사 원본 링크 · Littly"
          ],
          "note": "Littly 기록 · 12.12"
        },
        {
          "section": "result",
          "type": "line",
          "wide": false,
          "title": "공유.zip: 같은 형식을 이을수록 회당 조회 증가",
          "unit": "회",
          "items": [
            {
              "label": "1회",
              "value": 5196
            },
            {
              "label": "2회",
              "value": 6281
            },
            {
              "label": "3회",
              "value": 8626
            }
          ],
          "note": "2026.11.19 기준"
        },
        {
          "section": "result",
          "type": "bars",
          "wide": false,
          "title": "팔로워 대비 조회: 공유형이 정보형보다 높음",
          "unit": "%",
          "max": 100,
          "items": [
            {
              "label": "공유형",
              "value": 88.9,
              "hi": true
            },
            {
              "label": "정보형",
              "value": 59.3
            }
          ],
          "note": "2026.11.29 기준 · 이후 공유형 비중을 늘림"
        }
      ]
    },
    {
      "id": "outback",
      "name": "아웃백 홀 매니저",
      "categories": [
        "마케팅"
      ],
      "desc": "팀 인센티브 ‘하스필 야시장’으로 객단가 37,000원 → 43,000원(+16%), 2024년 전국 매출 1위",
      "displayProblem": "팀 인센티브 ‘하스필 야시장’으로 객단가 37,000원 → 43,000원(+16%), 2024년 전국 매출 1위",
      "problem": [
        "하남스타필드점 홀 매니저(2022.04~2024.12 · 2025.03~12). ‘하스필 야시장’(2024.05~07) 도입 전 객단가는 37,000원이었습니다.",
        "분기 매출 압박으로 상급 매니저는 숫자에, 홀 직원 48명은 피로감에 쫓기던 시기. 스테이크와 와인을 함께 권할 자발적인 이유가 필요했습니다."
      ],
      "judgmentEvidence": [
        "시간대별 매출·주문 패턴을 분석해 메뉴 제안 방식을 정했습니다."
      ],
      "approach": [
        {
          "label": "하스필 야시장",
          "text": "판매 실적과 뽑기 보상을 묶은 ‘하스필 야시장’을 제안하고, 먼저 실적을 내 보이고 저가 보상 비중을 늘려 점주와 동료 매니저를 설득. 홀 직원 48명 · 4개 팀, 와인·세트 판매 · 굿코멘트 · 객단가 목표에 점수를 주고 POS로 매일 집계해 마감 뒤 순위 공유(동점이면 고객 칭찬 우선)"
        },
        {
          "label": "월별 팀 경쟁",
          "text": "2025년 8·9·10월, 매달 다른 보드게임 판으로 매출 경쟁을 설계. 8월 국내 여행 보드게임(40칸·4팀), 9월 가을 단풍 나무(팀별 판에 단풍잎 스티커·토·일 2배), 10월 한가위 보름달 윷놀이(8×8 외곽 트랙·대각선 지름길)"
        },
        {
          "label": "설계 규칙",
          "text": "점수는 매출 지표와 연동 · 순위 보상은 팀 단위로 1회 · 마감 주는 모든 조건 2배"
        },
        {
          "label": "교육 기준",
          "text": "2025 시즌 직원 서비스 교육 기준. 메뉴(메뉴 구성과 추가 주문 제안) · 서비스(응대 단계별 기준) · 컴플레인(유형별 대응 절차)"
        }
      ],
      "outcome": [
        "분기 매출을 달성했고, 2024년 하남스타필드점은 전국 매출 1위였습니다. 이듬해 보드게임 프로모션 3종으로 이어졌습니다.",
        "아웃백 제2회 D.N.A 올해의 우수사원(2023.09.17, 하남스타필드점) · 3개월 연속 이달의 우수사원(2024.04~06)."
      ],
      "learned": [
        "메뉴 가격은 그대로 두고 직원이 메뉴를 권하는 방식만 바꿔도 객단가가 올랐습니다."
      ],
      "metrics": [
        {
          "value": "+16%",
          "label": "객단가",
          "note": "37,000원 → 43,000원 · 2024.05~07"
        },
        {
          "value": "전국 1위",
          "label": "매출",
          "note": "2024년 하남스타필드점"
        },
        {
          "value": "+3,515원",
          "label": "월별 프로모션 객단가",
          "note": "2025년 8·9·10월 합계"
        }
      ],
      "role": "고객응대 · 서비스 교육 · 홀 매니저",
      "period": "2022.04 – 2024.12 · 2025.03 – 12 (도합 3년 7개월)",
      "link": null,
      "image": {
        "src": "assets/projects/outback-board-08.jpg",
        "alt": "아웃백 8월 팀 프로모션 국내 여행 보드게임 판",
        "width": 533,
        "height": 319,
        "showInDetail": false
      },
      "detailImages": [
        {
          "src": "assets/projects/outback-board-08-full.jpg",
          "alt": "8월 국내 여행 보드게임 판",
          "width": 640,
          "height": 640,
          "caption": "8월 · 국내 여행 보드게임(40칸·4팀) · 객단가 전월 대비 +2,712원"
        },
        {
          "src": "assets/projects/outback-board-09-full.jpg",
          "alt": "9월 가을 단풍 나무 판",
          "width": 640,
          "height": 537,
          "caption": "9월 · 가을 단풍 나무(팀별 판에 단풍잎 스티커·토·일 2배) · 객단가 전월 대비 −482원"
        },
        {
          "src": "assets/projects/outback-board-10-full.jpg",
          "alt": "10월 한가위 보름달 윷놀이 판",
          "width": 640,
          "height": 640,
          "caption": "10월 · 한가위 보름달 윷놀이(8×8 외곽 트랙·대각선 지름길) · 객단가 전월 대비 +1,285원"
        }
      ],
      "contentStatus": "from_portfolio_2026_10",
      "sourceNote": "김시언_포트폴리오_카카오뱅크.pdf (2026.10) · 노션 경험 재료·업무 기록 정리(2026.12.04) · 뤼튼 Brand Marketer 포트폴리오 PDF(2026.11.30 제출본)",
      "cover": {
        "type": "board",
        "image": {
          "src": "assets/projects/outback-board-08-race.jpg",
          "width": 533,
          "height": 319
        },
        "pieces": [
          "#D3372D",
          "#2F62C6",
          "#2E9B4D",
          "#EFBD2E"
        ],
        "track": [
          [
            25.9,
            91.2
          ],
          [
            24.9,
            76.8
          ],
          [
            24.9,
            67.7
          ],
          [
            24.9,
            58.3
          ],
          [
            24.9,
            48.9
          ],
          [
            24.9,
            39.5
          ],
          [
            24.9,
            30.1
          ],
          [
            24.9,
            20.7
          ],
          [
            25.7,
            9.4
          ],
          [
            33.3,
            8.5
          ],
          [
            38.8,
            8.5
          ],
          [
            44.4,
            8.5
          ],
          [
            50,
            8.5
          ],
          [
            55.7,
            8.5
          ],
          [
            61.3,
            8.5
          ],
          [
            66.8,
            8.5
          ],
          [
            74.6,
            9.4
          ],
          [
            75.3,
            20.7
          ],
          [
            75.3,
            30.1
          ],
          [
            75.3,
            39.5
          ],
          [
            75.3,
            48.9
          ],
          [
            75.3,
            58.3
          ],
          [
            75.3,
            67.7
          ],
          [
            75.3,
            76.8
          ],
          [
            74.2,
            91.2
          ],
          [
            66.3,
            89.7
          ],
          [
            61.2,
            89.7
          ],
          [
            56,
            89.7
          ],
          [
            50.8,
            89.7
          ],
          [
            45.5,
            89.7
          ],
          [
            40.1,
            89.7
          ],
          [
            34.6,
            89.7
          ]
        ],
        "label": "8월 팀 프로모션",
        "title": "국내 여행 보드게임",
        "note": "객단가 전월 대비 +2,712원"
      },
      "training": {
        "title": "FOH CLASS 서비스 트레이닝북",
        "meta": "2024.06 · 직접 기획·제작 · 홀(FOH) 직원 교육용",
        "intro": "홀 직원 교육용 트레이닝북을 직접 만들었습니다. 일을 시작하기 전의 태도에서 고객 앞에서 꺼낼 말 한마디까지, 네 장으로 나눴습니다.",
        "pages": [
          {
            "src": "assets/projects/foh/s01.webp",
            "alt": "표지: FOH CLASS 서비스 트레이닝북. 가족을 모시듯, 뜻깊은 경험과 좋은 추억을 만드는 법",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s02.webp",
            "alt": "목차: 01 MIND · 02 SERVICE · 03 STRATEGY · 04 CLOSE",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s03.webp",
            "alt": "01 MIND: 우리는 모두 사람. 처음이니까 배우고 익히며 성장한다, 도덕과 책임감",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s04.webp",
            "alt": "좋은 서비스를 위한 4가지 태도: 겸손, 자기 객관화, 기분이 태도가 되지 않기, 긍정",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s05.webp",
            "alt": "02 SERVICE: 좋은 서비스는 사소한 것부터 차곡차곡 쌓아 뜻깊은 경험을 드리는 것",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s06.webp",
            "alt": "선 서비스를 만드는 세 문장",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s07.webp",
            "alt": "사례 1: 메뉴 선택을 돕는 세심한 관찰",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s08.webp",
            "alt": "사례 2: 아이의 생일을 기억하는 서비스",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s09.webp",
            "alt": "현장에서 실천하는 6가지 서비스 전략",
            "width": 1280,
            "height": 720
          },
          {
            "src": "assets/projects/foh/s10.webp",
            "alt": "마무리: 서비스는 어떻게 생각하고 실천하느냐에 달렸다",
            "width": 1280,
            "height": 720
          }
        ],
        "pagesNote": "원본 11쪽 가운데 매니저 실명이 담긴 1쪽(매니저들의 조언)은 빼고 실었습니다.",
        "chapters": [
          {
            "no": "01",
            "name": "MIND",
            "text": "일을 시작하기 전의 생각과 태도. 겸손, 자기 객관화, 기분이 태도가 되지 않기, 긍정"
          },
          {
            "no": "02",
            "name": "SERVICE",
            "text": "고객이 요청하기 전에 먼저 다가가는 ‘선 서비스’와 현장 사례 2가지"
          },
          {
            "no": "03",
            "name": "STRATEGY",
            "text": "현장에서 실천하는 6가지 전략. 넓은 시야, 대화, 표정·목소리, 과도한 관심 금지, 좋은 기억, 인사"
          },
          {
            "no": "04",
            "name": "CLOSE",
            "text": "혼자 풀기 어려울 때 기댈 매니저들의 조언과 마무리"
          }
        ],
        "phrasesLabel": "선 서비스를 만드는 세 문장",
        "phrases": [
          "음료수 더 리필 해드릴까요?",
          "피클 더 준비 해드릴까요?",
          "실례하겠습니다. 편안한 대화 환경을 위해 다 드신 그릇 정리해 드릴까요?"
        ],
        "case": {
          "label": "사례 · 메뉴 선택을 돕는 세심한 관찰",
          "steps": [
            "5분이 지나도 블로그와 메뉴판을 번갈아 보며 고민하는 고객에게 먼저 메뉴를 추천",
            "토마호크 스테이크의 세 부위를 설명하고 제휴 할인·멤버십 쿠폰·와인 혜택을 안내",
            "컷팅부터 중간 체크, 후식, 남은 빵 포장까지 끝까지 챙김"
          ],
          "quote": "너무 감사합니다. 잘 몰랐는데.. 되게 친절하시고 맛있게 잘 먹었어요. 다음에 또 올게요!",
          "note": "트레이닝북 7쪽 · 할인·혜택은 2024년 6월 기준"
        },
        "recognition": {
          "image": {
            "src": "assets/projects/outback-dna.jpg",
            "alt": "아웃백 하남스타필드점 D.N.A 선정 증서. 이름 김시언, 날짜 2023.09.17, 고객의 소리 원문이 함께 실려 있음",
            "width": 520,
            "height": 562,
            "caption": "D.N.A 선정 증서 · 고객의 소리 원문 포함"
          },
          "quote": {
            "text": "어느 외식업체에서도 만나 보지 못했던 귀한 직원인 것 같습니다",
            "source": "2023.09.17 고객의 소리 중"
          },
          "awards": [
            {
              "k": "2023.09.17 · 하남스타필드점",
              "v": "아웃백 제2회 D.N.A 올해의 우수사원"
            },
            {
              "k": "2024.04~06",
              "v": "3개월 연속 이달의 우수사원"
            }
          ]
        }
      },
      "intent": "분기 매출 목표 달성이 어려워 보이던 시기, 메뉴 가격은 그대로 두고 홀 직원 전체가 메뉴를 권할 이유를 팀 경쟁으로 만들었습니다.",
      "basis": [
        {
          "value": "37,000원",
          "label": "도입 전 객단가"
        },
        {
          "value": "48명 · 4팀",
          "label": "참여한 홀 직원"
        }
      ],
      "basisNote": "하스필 야시장 2024.05~07",
      "tools": [
        "POS 매출 데이터"
      ],
      "charts": [
        {
          "section": "result",
          "type": "slope",
          "title": "메뉴 가격 인상 없이 객단가 +16%",
          "unit": "원",
          "from": {
            "label": "도입 전",
            "value": 37000
          },
          "to": {
            "label": "2024.05~07",
            "value": 43000
          },
          "note": "하스필 야시장 · 하남스타필드점"
        },
        {
          "section": "result",
          "type": "waterfall",
          "wide": false,
          "title": "보드게임 프로모션 3개월, 객단가 합계 +3,515원",
          "items": [
            {
              "label": "8월",
              "value": 2712,
              "display": "+2,712"
            },
            {
              "label": "9월",
              "value": -482,
              "display": "−482"
            },
            {
              "label": "10월",
              "value": 1285,
              "display": "+1,285"
            }
          ],
          "totalLabel": "합계",
          "totalDisplay": "+3,515",
          "note": "2025년 월별 객단가 전월 대비(원)"
        }
      ]
    },
    {
      "id": "oztrip",
      "name": "OZ TRIP",
      "desc": "수도권 관광지 1,667곳 데이터로 60대의 근교 여행지를 골라 주는 서비스",
      "tags": "시니어 근교 여행 추천 한국관광 데이터랩 TourAPI Trip Fit Score 경진대회",
      "problem": [
        "팀 심층 인터뷰에서 60대가 장거리 단체 패키지를 고르는 이유는 취향보다 교통·숙소·일정·식사를 한 번에 해결하는 편의였습니다. 수도권 근교의 새 여가 공간은 전철로 가까워도 시니어에게 안내되는 경로가 없었습니다.",
        "데이터랩에서 두 세대가 찾는 곳은 거의 겹치지 않았고, 60대 이상은 새 장소를 받아들일 여지가 컸습니다. 그래서 문제를 ‘취향’이 아니라 ‘선택 경로와 실행 장벽’으로 정의했습니다."
      ],
      "approach": [
        {
          "label": "후보 160곳",
          "text": "60대가 많이 찾지만 덜 알려진 곳을 골랐습니다."
        },
        {
          "label": "Trip Fit Score",
          "text": "출발 위치 → 이동 반경(3~75km) → 여행 유형(최대 3개)을 고르면 1·2·3순위를 냅니다."
        },
        {
          "label": "추천 예시",
          "text": "서울역 · 건강·힐링 · 반경 30km → 1순위 긴고랑공원(76.5점, 10.5km)"
        },
        {
          "label": "발견 추천 · 코스뷰",
          "text": "고르지 않은 유형에서 1곳을 따로 제안하고, 현지인 맛집과 연관 지역 통행 데이터로 코스를 잇습니다."
        },
        {
          "label": "안정성 검증",
          "text": "시군구 71곳 × 9개월을 XGBoost로 검증해 월별 변동이 크다는 걸 확인하고, 데이터점수는 고정 · 개인화는 위치·반경·유형에서만 작동하게 나눴습니다."
        },
        {
          "label": "재현 패키지",
          "text": "원본 데이터 하나로 전처리 → 모델 → 기획서 그림까지 다시 만드는 분석 코드를 정리했습니다(약 1분)."
        },
        {
          "label": "효과 측정 설계",
          "text": "선택 완료율 · 결정 시간(인기순 목록과 A/B), 발견 추천 선택률, 맛집 저장률"
        }
      ],
      "evidence": null,
      "categories": [
        "서비스 기획"
      ],
      "role": "기획 · 데이터 전처리 · 마케팅 · 프론트엔드",
      "period": "2026.08 – 09 (접수 마감 9.30)",
      "outcome": [
        "2026 한국관광 데이터랩 활용 경진대회(문화체육관광부 · 한국관광공사)에 서식4 기획서로 냈고 수상하지 못했습니다. 추천 구조는 실데이터로 만들었지만 실제 사용 기록이 없었습니다."
      ],
      "link": "https://oz-trip.netlify.app/",
      "image": {
        "src": "assets/projects/oztrip-screen.jpg",
        "alt": "OZ TRIP 화면: ‘오늘은 어디로 가 볼까요?’와 출발역 선택",
        "width": 258,
        "height": 540,
        "showInDetail": false
      },
      "contentStatus": "from_docs_2026_11",
      "displayProblem": "수도권 관광지 1,667곳에서 추린 160곳으로 60대의 근교 여행지 1·2·3순위를 고르는 서비스",
      "judgmentEvidence": [
        {
          "label": "1차 · 여행 예보 (8.31)",
          "text": "혼잡도와 숙박 비용을 합친 ‘타이밍 지수’로 언제 가면 좋을지 알려 주는 서비스를 구상했습니다."
        },
        {
          "label": "2차 · Choice Trip (9.1)",
          "text": "조건을 넣으면 적합한 지역 TOP3를 고르는 구조로 바꾸고 AI 두 개로 모의 심사를 했습니다. 한쪽 평가는 56점이었고, 배점 60점(데이터 활용도 · 효과성)이 가설에 머물러 있다는 진단이 나왔습니다."
        },
        {
          "label": "3차 · 근교 여행 선택 (9.24)",
          "text": "가설보다 실데이터 분석을 먼저 하기로 하고, 데이터랩 4개 메뉴와 한국관광공사 TourAPI를 결합했습니다."
        },
        {
          "label": "분석 범위",
          "text": "65세 이상 수도권 전철 무임 이동을 기준으로 철도망이 닿지 않는 지역을 빼고 수도권 77개 시군구로 정했습니다."
        }
      ],
      "detailImages": [
        {
          "src": "assets/projects/oztrip-demo-poster.jpg",
          "video": "assets/projects/oztrip-demo.mp4",
          "webm": "assets/projects/oztrip-demo.webm",
          "width": 512,
          "height": 740,
          "alt": "OZ TRIP 시연 영상: 출발역을 수원역으로 바꾸고 거리·취향·익숙함을 고른 뒤, 추천 1위 서호공원의 하루 코스와 식사 장소, 다음 목적지를 봄",
          "caption": "실제 사이트 시연(2026.11.05 녹화, 16초) · 출발역 변경 → 거리·취향 선택 → 추천 결과 → 하루 코스"
        }
      ],
      "sourceNote": "서식4 기획서(2026.09.24), 노션 ‘여행 예보 기획 노트’(8.31), Choice Trip 평가 비교(9.1), 분석 코드 README(9.28), 공모요강, 김시언_포트폴리오_카카오뱅크.pdf · 역할: 사용자 확인(2026.11.06)",
      "learned": [
        "시니어 서비스는 새 기술보다 쓰기 쉬운 간단한 화면이 먼저입니다."
      ],
      "cover": {
        "type": "video",
        "frame": "phone",
        "src": "assets/projects/oztrip-demo.mp4",
        "webm": "assets/projects/oztrip-demo.webm",
        "poster": "assets/projects/oztrip-demo-poster.jpg",
        "url": "oz-trip.netlify.app"
      },
      "linkLabel": "oz-trip.netlify.app",
      "limitations": [
        {
          "label": "한계",
          "text": "가중치(0.25 : 0.5 : 0.25 등)는 탐색적 설계값이고, 실사용 기록이 없어 효과는 측정 계획으로만 남았습니다. 좌표가 없는 26곳은 거리 계산에서 빠졌습니다."
        }
      ],
      "metrics": [
        {
          "value": "1,667곳",
          "label": "분석한 수도권 관광지",
          "note": "77개 시군구"
        },
        {
          "value": "160곳",
          "label": "추천 후보",
          "note": "60대 구성비 × 빈틈지수"
        },
        {
          "value": "76.8%",
          "label": "반경 30km 추천 커버리지",
          "note": "자동 확장 시 100%"
        }
      ],
      "metricsNote": "서식4 기획서(2026.09.24) 기준 · 데이터 기간 2025.09~2026.08",
      "intent": "60대가 장거리 패키지 대신 수도권 근교를 고를 수 있게, 선택 경로와 실행 장벽을 줄이는 추천 서비스를 기획했습니다.",
      "basis": [
        {
          "value": "1곳",
          "label": "60대 이상 · 20대 핫플레이스 TOP10 중 겹친 곳"
        },
        {
          "value": "23.1% vs 41.5%",
          "label": "인기관광지 TOP30 5년 유지율 (60대 이상 vs 20대)"
        }
      ],
      "basisNote": "한국관광 데이터랩",
      "tools": [
        "한국관광 데이터랩",
        "TourAPI",
        "XGBoost",
        "Netlify"
      ],
      "charts": [
        {
          "section": "problem",
          "type": "dumbbell",
          "title": "인기관광지 TOP30 5년 유지율: 60대 이상이 더 낮음",
          "unit": "%",
          "min": 0,
          "max": 100,
          "a": {
            "label": "60대 이상",
            "value": 23.1,
            "display": "23.1%",
            "hi": true
          },
          "b": {
            "label": "20대",
            "value": 41.5,
            "display": "41.5%"
          },
          "note": "한국관광 데이터랩 · 낮을수록 새 장소로 많이 바뀜"
        },
        {
          "section": "problem",
          "type": "dots",
          "title": "핫플레이스 TOP10 중 두 세대가 겹친 곳 1곳",
          "total": 10,
          "on": 1,
          "cols": 10,
          "caption": "60대 이상 TOP10 중 20대 TOP10에도 있는 곳",
          "table": [
            [
              "60대 이상 TOP10",
              "10곳"
            ],
            [
              "20대 TOP10과 겹친 곳",
              "1곳"
            ]
          ],
          "note": "한국관광 데이터랩",
          "wide": false
        },
        {
          "section": "build",
          "type": "funnel",
          "title": "관광지 1,667곳 중 추천 후보 160곳",
          "unit": "곳",
          "items": [
            {
              "label": "수도권 관광지",
              "value": 1667
            },
            {
              "label": "추천 후보",
              "value": 160,
              "hi": true
            }
          ],
          "note": "60대 구성비 × 빈틈지수(외지인 순위 − 현지인 순위) · 수도권 77개 시군구"
        },
        {
          "section": "build",
          "type": "stack",
          "title": "Trip Fit Score 100점의 구성",
          "unit": "점",
          "items": [
            {
              "label": "데이터점수",
              "value": 40
            },
            {
              "label": "거리·유형",
              "value": 60
            }
          ]
        },
        {
          "section": "result",
          "type": "bullet",
          "title": "추천 커버리지: 기본 반경 76.8%, 자동 확장 시 100%",
          "max": 100,
          "maxLabel": "100%",
          "unit": "%",
          "items": [
            {
              "label": "반경 30km 기본값",
              "value": 76.8,
              "display": "76.8%"
            },
            {
              "label": "반경 자동 확장",
              "value": 100,
              "display": "100%",
              "hi": true
            }
          ]
        }
      ]
    },
    {
      "id": "draft",
      "name": "경매 드래프트 시스템",
      "categories": [
        "서비스 기획"
      ],
      "desc": "팀장 6명이 접속해 선수 24명을 10초 블라인드 입찰로 나누는 방송용 경매 드래프트",
      "displayProblem": "팀장 6명이 접속해 선수 24명을 10초 블라인드 입찰로 나누는 방송용 경매 드래프트",
      "problem": [
        "지난 시즌은 선수와 팀장이 서로 동의하면 같은 팀이 되는 방식이라, 방송으로 보면 결과만 있고 볼거리가 없었습니다.",
        "OCM 시즌3(오버워치 크리에이터 대회)는 6팀 30명(팀장 6 + 경매 대상 선수 24)으로 팀을 꾸리고, 시즌2에 이어 드래프트 경매로 선수를 나눕니다.",
        "팀장들이 각자 접속해 직접 경매하고, 팀·경매·시간 정보를 1920×1080 방송 화면 한 장에 스크롤 없이 담아야 했습니다."
      ],
      "judgmentEvidence": [
        {
          "label": "블라인드 입찰",
          "text": "실시간으로 최고가를 올리는 방식 대신, 10초 동안 비공개로 입찰한 뒤 동시에 공개하는 방식으로 바꿨습니다(‘도매시장 경매와 비슷한 시스템’)."
        },
        {
          "label": "질의응답 90초",
          "text": "팀장이 채팅으로 질문하고 중계진이 전달하는 자기소개·질의응답으로 바꿨습니다."
        },
        {
          "label": "음성 → 채팅",
          "text": "팀장 사이 음성 연결 오류를 직접 확인한 뒤 음성 기능을 빼고 질문 채팅만 남겼습니다."
        },
        {
          "label": "입찰 시간",
          "text": "15초 · 입찰마다 다시 15초(Arena) → 15초 · 입찰 시 8초 → 10초 블라인드 후 공개(Studio)"
        },
        {
          "label": "명단 보존",
          "text": "새 방을 만들면 입력한 정보가 사라질 수 있어 ‘현재 명단으로 새 방 만들기’를 넣었습니다."
        }
      ],
      "approach": [
        {
          "label": "만든 순서",
          "text": "OCM Draft Arena(9월) → OCM Draft Studio(10.4 ~ 11.4)로 다시 만듦"
        },
        {
          "label": "방 만들기",
          "text": "대회명 · 6팀과 팀장 · 선수 24명 · 팀당 포인트(기본 1,000)"
        },
        {
          "label": "진행자 화면",
          "text": "선수 공개, 타이머 멈춤·재개, 유찰 선수 재경매, 명단 편집, 동률 결정"
        },
        {
          "label": "팀장 화면",
          "text": "남은 포인트, 5포인트 단위 블라인드 입찰, 질문 채팅 (팀장 1 + 영입 최대 4명)"
        },
        {
          "label": "관전 · 방송 화면",
          "text": "좌우 팀 카드, 가운데 중계 화면 자리, 선수 정보, 팀별 입찰 결과와 타이머"
        },
        {
          "label": "동시 접속",
          "text": "방 상태를 서버에 저장해 약 1초마다 맞추고, 버전을 비교해 덮어쓰기를 막으며, 공개 전 입찰액은 다른 팀·방송 화면에 보내지 않습니다."
        },
        {
          "label": "내 역할 · AI 분업",
          "text": "규칙·화면 설계, 레퍼런스·수정 의견, 팀장 정보 입력과 실제 화면 확인은 직접. 개발 · 자동 테스트 · 배포는 AI와 함께"
        }
      ],
      "outcome": [
        "자동 테스트로 동시 입찰, 공개 전 입찰액 보호, 동률, 권한 없는 요청을 검사했고, 진행자 시작 요청을 동시에 보내도 한 건만 처리되는 것을 확인했습니다.",
        "직접 화면을 쓰며 찾은 음성 연결 오류 · 입찰 영역 잘림 · 방송 화면의 작은 글씨를 고쳤습니다."
      ],
      "role": "기획 · 규칙 설계 · 화면 설계 · 검수",
      "period": "2026.09 – 11 (Studio 10.4 ~ 11.4)",
      "link": "https://ocm-draft-studio.happychovy.chatgpt.site/",
      "image": null,
      "detailImages": [
        {
          "src": "assets/projects/draft-demo-poster.jpg",
          "video": "assets/projects/draft-demo.mp4",
          "webm": "assets/projects/draft-demo.webm",
          "width": 1280,
          "height": 740,
          "alt": "OCM 드래프트 스튜디오 화면 둘러보기: 6팀 경매 보드, 공개 선수·관전 모드, 방송 화면, 드래프트 방 만들기 설정과 선수 24명 명단",
          "caption": "실제 사이트 둘러보기(2026.11.05 녹화, 17초) · 입찰·방 만들기는 공유 서버에 저장되는 기능이라 실행하지 않고 화면만 보여 줌"
        },
        {
          "src": "assets/projects/draft-host.jpg",
          "alt": "드래프트 진행자 화면: 좌우 팀 카드와 가운데 경매 무대, 진행 버튼",
          "width": 776,
          "height": 361,
          "caption": "드래프트 진행자 화면"
        },
        {
          "src": "assets/projects/draft-viewer.jpg",
          "alt": "드래프트 시청자 화면: 좌우 팀 카드, 가운데 중계진 화면 자리, 선수 소개와 입찰 시간",
          "width": 925,
          "height": 444,
          "caption": "드래프트 시청자(방송) 화면"
        }
      ],
      "contentStatus": "from_build_log_2026_11",
      "sourceNote": "제작 대화·Studio 코드·자동 테스트·사용 설명서·대회 기획서를 정리한 답변(2026.11.06, 확인됨·부분 확인 항목만) · 김시언_포트폴리오_카카오뱅크.pdf. '티어별 시작가'·'명세서 v2.0'은 코드·원본에서 확인되지 않아 뺌 · 뤼튼 Brand Marketer 포트폴리오 PDF(2026.11.30 제출본)",
      "cover": {
        "type": "video",
        "src": "assets/projects/draft-demo.mp4",
        "webm": "assets/projects/draft-demo.webm",
        "poster": "assets/projects/draft-demo-poster.jpg",
        "url": "ocm-draft-studio"
      },
      "linkLabel": "OCM 드래프트 스튜디오",
      "tags": "OCM 이스포츠 경매 드래프트 블라인드 입찰 방송 화면 웹앱",
      "limitations": [
        {
          "label": "한계",
          "text": "2026.12.13 OCM 시즌3 드래프트에서 실제로 사용합니다(사용 결과는 드래프트 뒤에 더함). 화면은 약 1초 간격으로 맞추는 방식이라 즉시 반영을 보장하지 않습니다."
        }
      ],
      "intent": "팀장 6명이 포인트 1,000점으로 선수 24명을 사 가는 경매로 바꿔, 시청자가 결과를 예측하고 반응과 시청 시간이 늘도록 기획했습니다.",
      "basis": [
        {
          "value": "10초",
          "label": "블라인드 입찰 후 동시 공개"
        },
        {
          "value": "90초",
          "label": "자기소개·질의응답 (기획서 20~30초)"
        },
        {
          "value": "1920×1080",
          "label": "스크롤 없는 방송 화면"
        }
      ],
      "tools": [
        "React",
        "TypeScript",
        "Vinext",
        "Cloudflare Workers · D1 · R2",
        "ChatGPT Sites"
      ],
      "charts": [
        {
          "section": "judgment",
          "type": "range",
          "title": "어필 20~30초 → 자기소개·질의응답 90초",
          "max": 120,
          "unit": "초",
          "items": [
            {
              "label": "기획서 어필",
              "min": 20,
              "max": 30,
              "display": "20~30초"
            },
            {
              "label": "바꾼 질의응답",
              "min": 90,
              "max": 90,
              "display": "90초",
              "hi": true
            }
          ]
        }
      ]
    },
    {
      "id": "jigu",
      "name": "JIGU",
      "categories": [
        "서비스 기획"
      ],
      "desc": "글자 없는 로직 퍼즐 8종을 날짜마다 전 세계가 같은 문제로 푸는 퍼즐 사이트",
      "displayProblem": "글자 없는 로직 퍼즐 8종을 날짜마다 전 세계가 같은 문제로 푸는 퍼즐 사이트",
      "tags": "JIGU 지구 퍼즐 로직 퍼즐 데일리 바이브코딩 GitHub Pages 16개 언어",
      "intent": "사용하는 언어가 달라도 모두가 즐길 수 있게, 글자가 필요 없는 로직 퍼즐을 날짜마다 같은 문제로 내는 사이트를 만들었습니다.",
      "problem": [
        "나라와 언어에 상관없이 누구나 쓰고, 오래 머무는 사이트를 목표로 했습니다."
      ],
      "judgmentEvidence": [
        {
          "label": "글자 없는 퍼즐",
          "text": "번역할 말이 없어 16개 언어로 같은 문제를 낼 수 있습니다."
        },
        {
          "label": "서버 없이",
          "text": "날짜로 브라우저에서 문제를 만들어, 매일 올릴 것도 서버 · DB도 필요 없습니다."
        }
      ],
      "approach": [
        {
          "label": "퍼즐 8종",
          "text": "스도쿠 · 스타 배틀 · 바이너리 · 노노그램 · 지뢰찾기(추측 없이) · 머지(2048 계열) · 패스 · 라이츠"
        },
        {
          "label": "오늘의 퍼즐",
          "text": "날짜로 문제를 만들어 전 세계가 같은 문제를 풂 · 연속 기록 · 지난 문제 · 연습 문제 · 도전 링크"
        },
        {
          "label": "답은 하나",
          "text": "생성기가 답이 하나뿐인지 확인하고, 스도쿠 · 바이너리 · 노노그램 · 지뢰찾기는 사람식 풀이기로 추측 없이 풀리는지 검사"
        },
        {
          "label": "16개 언어",
          "text": "언어별 정적 페이지 · hreflang · 사이트맵 · 아랍어 오른쪽→왼쪽 배치"
        },
        {
          "label": "홈 화면 앱",
          "text": "홈 화면에 추가 · 한 번 방문하면 오프라인 · 오늘 퍼즐 인쇄 페이지"
        }
      ],
      "outcome": [
        "개인 앱으로 만들고 있으며 아직 공개 전입니다(저장소 2026.11.28 생성)."
      ],
      "metrics": [
        {
          "value": "8종",
          "label": "로직 퍼즐"
        },
        {
          "value": "24문제",
          "label": "하루 문제 수",
          "note": "크기 3단계"
        },
        {
          "value": "16개",
          "label": "언어"
        }
      ],
      "metricsNote": "GitHub 저장소 README 기준",
      "tools": [
        "HTML · CSS · JavaScript",
        "Node 20 (빌드 · 테스트)",
        "GitHub"
      ],
      "role": "기획 · 개발",
      "period": "2026.11.28 ~",
      "link": null,
      "image": {
        "src": "assets/projects/jigu-home.jpg",
        "alt": "JIGU 홈 화면: 지구는 하나, 퍼즐은 하루 한 세트. 오늘의 퍼즐 8종",
        "width": 711,
        "height": 608
      },
      "detailImages": [],
      "contentStatus": "from_portfolio_2026_12",
      "sourceNote": "뤼튼 Brand Marketer 포트폴리오 PDF(2026.11.30 제출본) 10쪽 · GitHub happybluebird/jigu README (2026.12 확인) · 공개 전(사용자 확인 2026.12.12)",
      "charts": [
        {
          "section": "build",
          "type": "dots",
          "title": "퍼즐 8종 × 크기 3단계 = 하루 24문제",
          "total": 24,
          "cols": 8,
          "shade": true,
          "names": [
            "스도쿠 · 크기 1단계",
            "스타 배틀 · 크기 1단계",
            "바이너리 · 크기 1단계",
            "노노그램 · 크기 1단계",
            "지뢰찾기 · 크기 1단계",
            "머지 · 크기 1단계",
            "패스 · 크기 1단계",
            "라이츠 · 크기 1단계",
            "스도쿠 · 크기 2단계",
            "스타 배틀 · 크기 2단계",
            "바이너리 · 크기 2단계",
            "노노그램 · 크기 2단계",
            "지뢰찾기 · 크기 2단계",
            "머지 · 크기 2단계",
            "패스 · 크기 2단계",
            "라이츠 · 크기 2단계",
            "스도쿠 · 크기 3단계",
            "스타 배틀 · 크기 3단계",
            "바이너리 · 크기 3단계",
            "노노그램 · 크기 3단계",
            "지뢰찾기 · 크기 3단계",
            "머지 · 크기 3단계",
            "패스 · 크기 3단계",
            "라이츠 · 크기 3단계"
          ],
          "caption": "가로: 퍼즐 8종 · 세로: 크기 1→3단계",
          "table": [
            [
              "퍼즐",
              "스도쿠 · 스타 배틀 · 바이너리 · 노노그램 · 지뢰찾기 · 머지 · 패스 · 라이츠"
            ],
            [
              "크기",
              "3단계"
            ],
            [
              "하루 문제",
              "24문제"
            ]
          ]
        }
      ]
    },
    {
      "id": "cardnews",
      "name": "카드뉴스 자동화",
      "categories": [
        "서비스 기획"
      ],
      "desc": "OCM 카드뉴스 제작 7단계 중 4단계를 자동화",
      "displayProblem": "OCM 카드뉴스 제작 7단계 중 4단계를 자동화",
      "problem": [
        "OCM 인스타그램 카드뉴스를 반복해서 만드는 일을 줄여야 했습니다."
      ],
      "judgmentEvidence": [
        "판단과 승인은 사람이, 반복은 스크립트·루틴이 맡도록 7단계를 나눴습니다."
      ],
      "approach": [
        {
          "label": "재료 수집 · 자동",
          "text": "노션 콘티·공식 소식·경기 일정, 매주 일요일 일괄"
        },
        {
          "label": "원고 · 직접",
          "text": "사실 확인표(값·출처·날짜) 먼저 작성"
        },
        {
          "label": "빌드 · 자동",
          "text": "카드 데이터 → SVG·HTML, 종류별 레이아웃"
        },
        {
          "label": "Figma · 자동",
          "text": "업로드·자간 보정, 버전 보관, PNG 내보내기"
        },
        {
          "label": "검수 · 직접",
          "text": "금지어·사진 중복·출처·글자 넘침"
        },
        {
          "label": "게시 승인 · 직접",
          "text": "웹 20장·예약 10장, 음악은 앱에서"
        },
        {
          "label": "성과 분석 · 자동",
          "text": "매일 CSV 수집, 게시 후 7·14·30일 비교"
        },
        {
          "label": "릴스",
          "text": "Claude Code + Higgsfield로 제작"
        },
        "분업: 시언(기획 결정 · 검수 · 승인) · Aside(빌드 · Figma · 게시 · CSV) · Claude Code(스크립트 · 인사이트 분석). Figma ‘OCM 카드뉴스 아카이브’에서 새 버전은 이전 버전 위에 쌓고 지우지 않습니다(최대 v15)."
      ],
      "outcome": [
        "자동화 전후 제작 시간과 작업량은 따로 재지 않아, 수치로 된 결과는 없습니다."
      ],
      "role": "기획 결정 · 검수 · 승인",
      "period": "2026 시즌3",
      "link": null,
      "image": null,
      "detailImages": [
        {
          "src": "assets/projects/cardnews-demo-poster.jpg",
          "video": "assets/projects/cardnews-demo.mp4",
          "webm": "assets/projects/cardnews-demo.webm",
          "width": 1280,
          "height": 740,
          "alt": "카드뉴스 자동화 시연 영상: 터미널에서 factory.py로 Vol.02 경기 일정 세트를 빌드해 카드 7장이 만들어지고, 빌드가 만든 미리보기에서 카드 7장을 훑은 뒤, 팀 로고 맞대결로 배치된 카드 2를 크게 보고, 자동 생성한 인스타 넘김 미리보기(Vol.06)를 봄",
          "caption": "실제 자동화 시연(작업 폴더 복사본에서 2026.11.06 실행·녹화, 19초 · 1.25배) · 빌드 명령 → 카드 7장 미리보기 → 카드 2 → 게시 전 인스타 넘김 미리보기(Vol.06) · 터미널 화면은 같은 날 실행한 명령과 출력을 그대로 옮겨 다시 보여 준 것"
        }
      ],
      "contentStatus": "from_portfolio_2026_10",
      "sourceNote": "김시언_포트폴리오_카카오뱅크.pdf (2026.10) · 노션 경험 재료·업무 기록 정리(2026.12.04)",
      "cover": {
        "type": "video",
        "src": "assets/projects/cardnews-demo.mp4",
        "webm": "assets/projects/cardnews-demo.webm",
        "poster": "assets/projects/cardnews-demo-poster.jpg",
        "url": "OCM_Ver · factory.py"
      },
      "intent": "판단과 승인은 사람이, 반복은 스크립트가 맡도록 OCM 카드뉴스 제작을 7단계로 나눴습니다.",
      "basis": [
        {
          "value": "7단계",
          "label": "재료 수집 → 원고 → 빌드 → Figma → 검수 → 게시 승인 → 성과 분석"
        },
        {
          "value": "4단계",
          "label": "자동화한 단계"
        }
      ],
      "tools": [
        "Claude Code",
        "Python",
        "Figma",
        "Notion",
        "Higgsfield"
      ],
      "resultNote": "측정한 수치 없음 — 자동화 전후 제작 시간을 따로 재지 않음",
      "charts": [
        {
          "section": "judgment",
          "type": "steps",
          "title": "제작 7단계 중 4단계 자동, 3단계 직접",
          "onLabel": "자동",
          "offLabel": "직접",
          "items": [
            {
              "label": "수집",
              "on": true
            },
            {
              "label": "원고",
              "on": false
            },
            {
              "label": "빌드",
              "on": true
            },
            {
              "label": "Figma",
              "on": true
            },
            {
              "label": "검수",
              "on": false
            },
            {
              "label": "승인",
              "on": false
            },
            {
              "label": "분석",
              "on": true
            }
          ],
          "note": "단계 구성입니다. 자동화 전후 제작 시간은 재지 않았습니다."
        }
      ]
    },
    {
      "id": "school",
      "name": "스쿨존윅",
      "categories": [
        "서비스 기획"
      ],
      "desc": "성남시 스쿨존 142곳의 어린이 사고 위험도 예측",
      "displayProblem": "성남시 스쿨존 142곳의 안전시설·도로 구조로 어린이 사고 위험도 예측(AUC 0.807)",
      "tags": "스쿨존 데이터 전처리 EDA 머신러닝 Azure Custom Vision Streamlit",
      "problem": [
        "스쿨존마다 안전시설과 도로 구조가 달라, 어느 곳부터 시설을 보강해야 할지 판단할 근거가 필요했습니다.",
        "안전시설물 데이터와 로드뷰 이미지로 스쿨존별 어린이 교통사고 위험도를 예측하는 모델을 만들었습니다(MS AI School 9기 1차 팀 프로젝트)."
      ],
      "judgmentEvidence": [
        {
          "label": "분석 범위",
          "text": "경기도 어린이보호구역에서 성남시(분당·수정·중원구)로 좁혔습니다."
        },
        {
          "label": "사고 반경",
          "text": "스쿨존 반경을 200m에서 300m로 넓혀 사고다발지를 묶었습니다."
        },
        {
          "label": "깨진 값",
          "text": "사고 유형이 ‘보행어?’로 깨진 8건을 ‘보행어린이사고다발지’로 바로잡았습니다(54건 → 62건)."
        },
        {
          "label": "위험 점수",
          "text": "사망 5 · 중상 3 · 경상 1 · 부상 0.5점으로 더해 10점 이상 Red, 5점 이상 Yellow, 그 아래 Green으로 나누는 기준을 정했습니다."
        }
      ],
      "approach": [
        {
          "label": "내 역할 · 전처리",
          "text": "성남시 스쿨존·사고 데이터를 정제하고, 학교마다 반경 300m 안의 시설물 10종(CCTV·무인카메라·신호등·횡단보도·옐로카펫 등)을 세어 지표로 만들었습니다."
        },
        {
          "label": "내 역할 · EDA",
          "text": "사고 TOP 10 학교의 연도별 사고, 학교별 세부 위험 점수(사고 30 · 어린이 인구 13 · 어린이 비율 7), 시설물 K-means 3등급(취약 · 보통 · 우수) 분포를 그렸습니다."
        },
        {
          "label": "팀 파이프라인",
          "text": "로드뷰 약 4,000장 → Azure Custom Vision으로 도로 구조 위험도(1단계) → 시설 데이터와 합쳐 로지스틱 회귀(L1 · SMOTE · OOF, 2단계) → SHAP 해석 → Streamlit 대시보드"
        }
      ],
      "outcome": [
        "광명시 51곳으로 외부 검증했습니다.",
        "대시보드에서 지도 · 등급 · D등급 시설 보강 시뮬레이션을 보여 줍니다(CCTV 1대 추가 시 위험 확률 −2.3%p)."
      ],
      "metrics": [
        {
          "value": "0.807",
          "label": "최종 모델 AUC",
          "note": "Recall 0.750"
        },
        {
          "value": "7.6배",
          "label": "D등급 vs A등급 평균 사고",
          "note": "12.2건 vs 1.6건"
        },
        {
          "value": "142곳",
          "label": "분석한 성남시 스쿨존",
          "note": "외부 검증 광명시 51곳"
        }
      ],
      "metricsNote": "팀 결과 · GitHub README 기준",
      "role": "데이터 전처리 · EDA",
      "period": "2026.02.23 ~ 03.10",
      "link": "https://github.com/happybluebird/Microsoft-Ai-School-1st-Project_School-Zone-Safety-Risk-Prediction-Model",
      "linkLabel": "GitHub 저장소",
      "image": null,
      "detailImages": [
        {
          "src": "assets/projects/school-demo-poster.jpg",
          "video": "assets/projects/school-demo.mp4",
          "webm": "assets/projects/school-demo.webm",
          "width": 1280,
          "height": 740,
          "alt": "스쿨존 안전 분석 대시보드 시연 영상: 성남시 스쿨존 142개소 지표 카드와 안전점수 상·하위 5곳, 안전 등급 색으로 표시한 성남 지도, D등급 시설별 개선 제안, 구별 시설 보유 현황 차트, 광명시 51개소 시뮬레이션 지도, 모델 분석의 시스템 아키텍처를 차례로 봄",
          "caption": "팀 Streamlit 대시보드 시연(Streamlit Cloud 배포본, 2026.11.05 녹화, 22초 · 1.3배) · 개요 → 성남 지도 → D등급 개선 제안 → 시설점수 → 광명 시뮬레이션 → 모델 분석"
        }
      ],
      "contentStatus": "from_github_2026_11",
      "sourceNote": "GitHub 저장소 README·커밋 기록 (2026.11 확인)",
      "cover": {
        "type": "video",
        "src": "assets/projects/school-demo.mp4",
        "webm": "assets/projects/school-demo.webm",
        "poster": "assets/projects/school-demo-poster.jpg",
        "url": "schoolzone-dashboard · Streamlit"
      },
      "intent": "스쿨존마다 다른 안전시설과 도로 구조를 근거로, 어느 곳부터 시설을 보강할지 고르는 사고 위험도 예측 모델을 만들었습니다.",
      "basis": [
        {
          "value": "2,932 → 142곳",
          "label": "경기도 → 성남시 스쿨존"
        },
        {
          "value": "173 → 195건",
          "label": "사고 반경 200m → 300m"
        },
        {
          "value": "54 → 62건",
          "label": "깨진 사고 유형을 바로잡은 뒤"
        }
      ],
      "tools": [
        "Python",
        "Azure Custom Vision",
        "Azure Machine Learning",
        "SHAP",
        "Folium",
        "Streamlit"
      ],
      "charts": [
        {
          "section": "judgment",
          "type": "funnel",
          "title": "경기도 스쿨존 2,932곳 중 성남시 142곳",
          "unit": "곳",
          "items": [
            {
              "label": "경기도",
              "value": 2932
            },
            {
              "label": "성남시",
              "value": 142,
              "hi": true
            }
          ],
          "note": "분당·수정·중원구"
        },
        {
          "section": "judgment",
          "type": "bars",
          "title": "사고다발지 2,611건 중 스쿨존 반경 300m 안 195건",
          "unit": "건",
          "items": [
            {
              "label": "경기도 사고다발지",
              "value": 2611
            },
            {
              "label": "반경 200m",
              "value": 173
            },
            {
              "label": "반경 300m",
              "value": 195,
              "hi": true
            }
          ]
        },
        {
          "section": "result",
          "type": "bars",
          "wide": false,
          "title": "D등급 평균 사고 12.2건, A등급의 7.6배",
          "unit": "건",
          "items": [
            {
              "label": "D등급",
              "value": 12.2,
              "hi": true
            },
            {
              "label": "A등급",
              "value": 1.6
            }
          ],
          "note": "안전 등급별 스쿨존 평균 사고"
        },
        {
          "section": "result",
          "type": "bullet",
          "wide": false,
          "title": "최종 모델 AUC 0.807 · Recall 0.750",
          "max": 1,
          "maxLabel": "1.0",
          "items": [
            {
              "label": "AUC",
              "value": 0.807,
              "display": "0.807",
              "hi": true
            },
            {
              "label": "Recall",
              "value": 0.75,
              "display": "0.750"
            }
          ]
        },
        {
          "section": "result",
          "type": "dots",
          "title": "변수 17개 중 5개를 남김",
          "total": 17,
          "on": 5,
          "cols": 17,
          "names": [
            "어린이 인구",
            "CCTV × 어린이 인구",
            "사고 이력",
            "과속방지턱",
            "횡단보도"
          ],
          "table": [
            [
              "남긴 변수",
              "어린이 인구 · CCTV × 어린이 인구 · 사고 이력 · 과속방지턱 · 횡단보도"
            ],
            [
              "전체 변수",
              "17개"
            ]
          ],
          "note": "남긴 5개: 어린이 인구 · CCTV × 어린이 인구 · 사고 이력 · 과속방지턱 · 횡단보도"
        }
      ]
    },
    {
      "id": "moving",
      "name": "이사이상무",
      "categories": [
        "서비스 기획",
        "UI/UX"
      ],
      "desc": "이사 전후 행정을 법령 근거로 안내하는 AI 이사 도우미",
      "displayProblem": "자취·가족, 월세·전세 조건을 넣으면 이사 행정을 법적 기한 D-day 순으로 정리하는 앱",
      "tags": "이사 행정 체크리스트 RAG Azure OpenAI React Native UI 디자인",
      "problem": [
        "이사하면 전입신고 · 확정일자 · 공과금 · 우편물 전송 같은 행정을 차례로 처리해야 하고, 상당수는 기한을 놓치면 과태료가 붙습니다.",
        "자취·가족, 월세·전세, 반려동물·자녀 여부에 따라 할 일이 다른데, 기존 서비스는 신고를 처리해 줄 뿐 무엇이 필요한지는 알려 주지 않습니다."
      ],
      "judgmentEvidence": [
        {
          "label": "하이브리드",
          "text": "모든 조건을 LLM에 넘기니 같은 입력에도 결과가 달라졌습니다. 정해진 조건(토글)은 정적 매핑으로, 자유 텍스트만 LLM으로 나눴습니다."
        },
        {
          "label": "판정은 규칙으로",
          "text": "등기부등본은 추출(Document Intelligence) · 판정(공개한 규칙) · 해석(GPT-4o)을 나눠 LLM이 위험을 판정하지 않게 했고, 종합 점수는 일부러 만들지 않았습니다."
        }
      ],
      "approach": [
        {
          "label": "내 역할",
          "text": "서비스 기획(20·30·40대 퍼소나), 전체 화면 UI 제작·디자인, 도메인 리서치, AI 윤리 6대 원칙 정리, 데이터 수집·전처리, 등기부등본 학습 데이터 라벨링, 앱 테스트, 발표 슬라이드 34장 구성"
        },
        {
          "label": "발표",
          "text": "문제 정의와 서비스 소개 파트"
        },
        {
          "label": "이사 체크리스트",
          "text": "조건을 넣으면 법적 기한 기준 D-day 타임라인을 만들고, 기한이 공휴일이면 다음 평일로 옮깁니다."
        },
        {
          "label": "등기부등본 해석기",
          "text": "PDF를 올리면 위험 · 주의 · 안전으로 나눠 풀어 설명합니다."
        },
        {
          "label": "꽉꽉봇",
          "text": "법령 · 해설 · 기관 정보 인덱스 3개를 같이 검색해 출처를 붙여 답하는 RAG 챗봇(음성 입력)"
        },
        {
          "label": "책임 있는 AI",
          "text": "개인정보 최소 수집(비로그인 · 업로드 즉시 삭제), 종합 점수 미제공, 위험 분류 규칙 공개, 출처 공개, 도메인 한정"
        }
      ],
      "outcome": [
        "React Native(Expo) 앱으로 체크리스트 · 등기부등본 해석기 · 꽉꽉봇을 만들었습니다.",
        "MS AI School 9기 2차 팀 프로젝트 6팀 중 1위."
      ],
      "role": "UI 디자인 · 리서치 · 발표",
      "period": "2026.04.13 ~ 04.26",
      "link": "https://github.com/happybluebird/Microsoft-Ai-School-2nd-project-isa-isangmu",
      "linkLabel": "GitHub 저장소",
      "image": null,
      "detailImages": [
        {
          "src": "assets/projects/moving-demo-poster.jpg",
          "video": "assets/projects/moving-demo.mp4",
          "webm": "assets/projects/moving-demo.webm",
          "width": 512,
          "height": 740,
          "alt": "이사이상무 시연 영상: 시작하기 → 체크리스트 조건(자취·월세·반려동물, 이사일 2027년 1월 15일)을 고르고 생성 → 법령 근거가 달린 D-day 타임라인을 내려 보고 전입신고 항목 상세(마감·과태료·주민등록법 제16조)를 연 뒤, 홈의 D-71 화면, 계약 전 체크(위험 샘플 입력), 꽉꽉봇 화면을 둘러봄",
          "caption": "실제 앱 시연(웹 빌드 + 팀 서버, 2026.11.05 녹화, 23초 · 1.3배, 서버 대기는 줄임) · 팀 Azure 자원이 내려가 체크리스트는 AI 대신 규칙 기반 기본 결과로 나오고(화면 위 안내), 등기부등본 분석·꽉꽉봇 답변은 실행하지 않고 화면만 보여 줌"
        }
      ],
      "contentStatus": "from_github_2026_11",
      "sourceNote": "GitHub 저장소 README (2026.11 확인) · 노션 경험 재료·업무 기록 정리(2026.12.04)",
      "cover": {
        "type": "video",
        "frame": "phone",
        "src": "assets/projects/moving-demo.mp4",
        "webm": "assets/projects/moving-demo.webm",
        "poster": "assets/projects/moving-demo-poster.jpg",
        "url": "이사이상무 앱"
      },
      "metrics": [
        {
          "value": "1위",
          "label": "2차 팀 프로젝트",
          "note": "6팀 중"
        }
      ],
      "metricsNote": "팀 결과",
      "intent": "자취·가족, 월세·전세 같은 조건마다 다른 이사 행정을 법적 기한 순으로 알려 주는 앱을 기획했습니다.",
      "tools": [
        "React Native (Expo)",
        "Azure OpenAI (GPT-4o)",
        "Azure Document Intelligence",
        "Azure AI Search",
        "Figma",
        "Stitch"
      ],
      "charts": [
        {
          "section": "result",
          "type": "bars",
          "title": "꽉꽉봇 검색 인덱스 3개, 합계 2,097건",
          "unit": "건",
          "items": [
            {
              "label": "법령",
              "value": 1635,
              "hi": true
            },
            {
              "label": "해설",
              "value": 340
            },
            {
              "label": "기관 매핑",
              "value": 122
            }
          ]
        }
      ]
    },
    {
      "id": "mindpalace",
      "name": "기억의 궁전",
      "categories": [
        "서비스 기획",
        "UI/UX"
      ],
      "desc": "학습 PDF를 3D 기억의 궁전으로 바꿔 걸으며 외우는 서비스",
      "displayProblem": "학습 PDF의 개념을 3D 방 가구에 배치해 걸으며 외우는 서비스",
      "tags": "기억의 궁전 3D GraphRAG Azure 랜딩 UI 공간음향",
      "problem": [
        "목록처럼 평평한 자료에는 위치 단서가 없어서, 여러 번 읽어도 다시 꺼내기 어렵습니다.",
        "기억의 궁전(장소법)은 효과가 알려져 있지만 분류 · 단서화 · 배치를 직접 설계해야 해서 쓰기 어렵습니다. 이 설계를 AI가 맡는 서비스를 팀 프로젝트로 만들었습니다."
      ],
      "judgmentEvidence": [
        {
          "label": "근거",
          "text": "장소법 훈련의 효과를 잰 연구(Dresler et al., Neuron 2017)에서 출발했습니다."
        },
        {
          "label": "멘토 피드백",
          "text": "범용 도메인 대신 한국사 · AI 교안으로 좁혀 검증하고, 직접 조립한 파이프라인 대신 GraphRAG를 본체로 삼았습니다."
        },
        {
          "label": "의견 조율",
          "text": "팀원 2명의 의견이 부딪혔을 때 두 안이 겹치는 부분부터 반영하자고 설득해 기획을 확정했습니다."
        }
      ],
      "approach": [
        {
          "label": "서비스 흐름",
          "text": "PDF 업로드 → GraphRAG로 개념·관계 추출 → VWorld 3D 지도에서 명소 선택 → 가구마다 개념이 놓인 방을 1인칭으로 걷기 → 간격 복습 · 챗봇 · 퀴즈"
        },
        {
          "label": "내 역할 · 초기 설계",
          "text": "전체 파이프라인 초안을 설계하고, gpt-4.1-mini로 목차 추출을 실험해 비용을 산정했습니다."
        },
        {
          "label": "내 역할 · 홈",
          "text": "히어로 · 문제 제기 · 체험 순서 · FAQ 카피와 화면, 엔딩 입장 영상을 만들었습니다."
        },
        {
          "label": "내 역할 · 챗봇·퀴즈",
          "text": "방 안에서 바로 푸는 퀴즈 설정 화면과 위젯, 챗봇 음성 안내(TTS) · 음성 입력(STT), RAG 답변의 출처 복원을 맡았습니다."
        },
        {
          "label": "내 역할 · 공간음향",
          "text": "입장 지점을 기준으로 소리에 방향이 생기는 HRTF 3D 오디오를 넣고, 개념 카드의 ‘설명 듣기’와 연결했습니다."
        }
      ],
      "outcome": [
        "한국사 · AI 교안 · 경제 · 회계 감사 4과목으로 검증했고, RAG 답변은 약 7~8초 걸립니다.",
        "근거 문서에 없는 질문은 일반 지식으로 답하지 않고 거절하게 했습니다."
      ],
      "limitations": [
        {
          "label": "한계",
          "text": "다른 개념과 연결되지 않은 개념(예: 측우기)은 답이 약하고, 한 번에 처리하는 자료는 10MB · 50쪽 이내입니다."
        }
      ],
      "metrics": [
        {
          "value": "4과목",
          "label": "검증한 과목",
          "note": "한국사 · AI 교안 · 경제 · 회계 감사"
        },
        {
          "value": "7~8초",
          "label": "RAG 답변 시간",
          "note": "GraphRAG global 검색 기준"
        }
      ],
      "metricsNote": "팀 결과 · GitHub README 기준",
      "role": "UI · 데이터 전처리",
      "period": "2026.05.20 ~ 06.25",
      "link": "https://github.com/happybluebird/Mindpalace_Microsoft9ai_Thirdprj-",
      "linkLabel": "GitHub 저장소",
      "image": null,
      "detailImages": [
        {
          "src": "assets/projects/palace-live-poster.jpg",
          "video": "assets/projects/palace-live.mp4",
          "webm": "assets/projects/palace-live.webm",
          "width": 1280,
          "height": 740,
          "alt": "기억의 궁전 시연 영상: 홈에서 궁궐 그림 히어로, ‘읽기만 한 기억은 오래 머물지 않습니다’ 문제 제기, 여섯 걸음 카드 넘기기, 3D 둘러보기 영상, 자주 묻는 질문, ‘환영합니다’ 입장 영상을 지나, 데모 데이터로 도시를 고르고 한국사 6개 챕터를 명소·방에 배치하는 구성 화면과 방 디자인 고르기를 봄",
          "caption": "팀 GitHub Pages 포트폴리오 데모(정적 배포, 2026.11.06 녹화, 22초 · 1.3배) · 홈 → 데모 데이터로 도시 선택 → 학습 구성 → 방 디자인 · Azure 백엔드가 종료돼 챗봇·PDF 분석·3D 지도·방 걷기는 이 배포본에서 동작하지 않아 아래 두 장(라이브 데모 당시 캡처)으로 대신함"
        },
        {
          "src": "assets/projects/palace-quiz.jpg",
          "width": 1440,
          "height": 900,
          "alt": "3D 지도 위 퀴즈 창: 주제 입력, 문제 수 3 · 5 · 8 · 10, 객관식 · OX · 단답형 선택과 ‘퀴즈 만들기’ 버튼",
          "caption": "퀴즈 설정 · 걷던 자리에서 바로 출제"
        },
        {
          "src": "assets/projects/palace-assistant.jpg",
          "width": 1440,
          "height": 900,
          "alt": "3D 지도 옆 기억의 궁전 도우미 챗봇이 ‘훈구와 사림의 차이’ 질문에 답하고, 테마 · 화면 이동 · 음성 안내 버튼이 있는 화면",
          "caption": "도우미 챗봇 · 음성 안내와 RAG 답변"
        }
      ],
      "contentStatus": "from_github_2026_11",
      "sourceNote": "GitHub 저장소 README·CONTRIBUTORS·커밋 기록 (2026.11 확인). 시연 영상은 팀 GitHub Pages 포트폴리오 데모, 화면 2장은 저장소 docs/ui(라이브 데모 캡처) · 노션 경험 재료·업무 기록 정리(2026.12.04)",
      "cover": {
        "type": "video",
        "src": "assets/projects/palace-live.mp4",
        "webm": "assets/projects/palace-live.webm",
        "poster": "assets/projects/palace-live-poster.jpg",
        "url": "phreno0.github.io · 기억의 궁전"
      },
      "intent": "기억의 궁전(장소법)의 분류 · 단서화 · 배치를 AI가 맡아, 학습 PDF를 3D 공간에서 걸으며 외우게 하는 서비스입니다.",
      "basis": [
        {
          "value": "26 → 62개",
          "label": "6주 훈련 뒤 무작위 단어 회상 (Dresler et al., Neuron 2017)"
        },
        {
          "value": "5~6원 · 13~15원",
          "label": "목차 추출 비용: 교안 · 국사"
        }
      ],
      "tools": [
        "GraphRAG",
        "Azure",
        "gpt-4.1-mini",
        "VWorld 3D 지도",
        "TTS · STT",
        "HRTF 3D 오디오"
      ],
      "charts": [
        {
          "section": "judgment",
          "type": "slope",
          "title": "6주 훈련 뒤 무작위 단어 회상 26개 → 62개",
          "unit": "개",
          "from": {
            "label": "훈련 전",
            "value": 26
          },
          "to": {
            "label": "6주 뒤",
            "value": 62
          },
          "note": "Dresler et al., Neuron 2017 · 하루 30분 훈련"
        },
        {
          "section": "build",
          "type": "range",
          "title": "목차 추출 비용: 교안 5~6원 · 국사 13~15원",
          "max": 20,
          "unit": "원",
          "items": [
            {
              "label": "AI 교안",
              "min": 5,
              "max": 6,
              "display": "5~6원"
            },
            {
              "label": "한국사",
              "min": 13,
              "max": 15,
              "display": "13~15원",
              "hi": true
            }
          ],
          "note": "gpt-4.1-mini 직접 실험 · 자료 1건당"
        }
      ]
    },
    {
      "id": "gamdong",
      "name": "「감&동」 2025년 호",
      "categories": [
        "출판"
      ],
      "desc": "신구대 미디어콘텐츠과 정규 잡지 84쪽 · 500부, 원고 21편 중 12편 집필",
      "displayProblem": "신구대 미디어콘텐츠과 정규 잡지 84쪽 · 500부, 원고 21편 중 12편 집필",
      "problem": [
        "신구대학교 미디어콘텐츠과가 해마다 축제에서 나눠 주는 정규 잡지입니다.",
        "84쪽을 백마대동제 날짜에 맞춰 내야 했습니다."
      ],
      "judgmentEvidence": [
        {
          "label": "독자",
          "text": "신구대 학생 중 새로운 것을 찾아보고 직접 경험하기 좋아하는 학생으로 좁혔습니다."
        }
      ],
      "approach": [
        {
          "label": "탐방 기획",
          "text": "성수 팝업스토어(빵빵이 팝업) · 디즈니 기획전 · 서울디자인페스티벌을 다녀와 소개"
        },
        {
          "label": "내 역할",
          "text": "기획부장. 디자인 총괄 · 레이아웃 배치 · 원고 주 필자 · 전체 원고 검수"
        }
      ],
      "outcome": [
        "84쪽 · 500부를 축제 날짜에 맞춰 내고 백마대동제에서 배포했습니다. E북도 함께 만들었습니다."
      ],
      "metrics": [
        {
          "value": "84쪽",
          "label": "분량"
        },
        {
          "value": "500부",
          "label": "발행",
          "note": "백마대동제 배포"
        },
        {
          "value": "12편",
          "label": "주 필자",
          "note": "원고 21편 중"
        }
      ],
      "role": "기획부장 · 디자인 총괄 · 원고 · 검수",
      "period": "2025",
      "link": null,
      "image": {
        "src": "assets/projects/gamdong-spreads.jpg",
        "alt": "「감&동」 2025년 호 표지와 탐방 기사 펼침면들",
        "width": 1260,
        "height": 908,
        "caption": "「감&동」 2025년 호 표지와 펼침면"
      },
      "detailImages": [],
      "contentStatus": "from_portfolio_2026_11",
      "sourceNote": "뤼튼 Brand Marketer 포트폴리오·경력기술서(2026.11.30 제출본, 노션 지원 현황) · 노션 경험 재료(2026.12.04)",
      "intent": "학과가 해마다 축제에서 나눠 주는 잡지를, 새로운 것을 직접 경험하기 좋아하는 학생에게 맞춰 기획했습니다.",
      "charts": [
        {
          "section": "build",
          "type": "waffle",
          "title": "원고 21편 중 12편 주 필자",
          "part": 12,
          "total": 21,
          "cols": 7,
          "unit": "편",
          "partLabel": "주 필자",
          "totalLabel": "전체 원고"
        }
      ]
    },
    {
      "id": "tmde",
      "name": "「TMDE」",
      "categories": [
        "출판"
      ],
      "desc": "2025년 상반기 미디어 트렌드를 한 권에 담은 잡지 126쪽, 대학생 출판콘텐츠 공모전 우수상",
      "displayProblem": "2025년 상반기 미디어 트렌드를 한 권에 담은 잡지 126쪽, 대학생 출판콘텐츠 공모전 우수상",
      "tags": "TMDE TΣDE Trend Media Experience 잡지 InDesign 출판콘텐츠 공모전",
      "problem": [
        "TMDE(Trend Media Experience)는 2025년 상반기 미디어 소식을 한 번에 보고 싶은 독자를 위한 잡지입니다.",
        "과학 분야 원고와 레이아웃을 맡았습니다."
      ],
      "judgmentEvidence": [
        {
          "label": "원고 기준",
          "text": "미디어와 AI, 과학기술을 이야기할 때 빠질 수 없는 주제인가"
        }
      ],
      "approach": [
        {
          "label": "제목 표기",
          "text": "M을 합의 기호 Σ(시그마)로 바꿔 「TΣDE」로 표기. 트렌드와 미디어 경험을 더한다는 뜻"
        },
        {
          "label": "과학 분야 4편",
          "text": "AI는 어디까지 확장될 수 있을까? · 이세돌 VS 알파고 · 제2의 지구 화성 · 실생활 속 과학(106~121쪽)"
        },
        {
          "label": "내 역할",
          "text": "과학 분야 원고 · 레이아웃(InDesign)"
        }
      ],
      "outcome": [
        "126쪽 · 40부를 발행했습니다.",
        "제12회 대학생 출판콘텐츠 공모전 잡지 부문 우수상(2025.10.31, (사)출판문화학회)."
      ],
      "metrics": [
        {
          "value": "126쪽",
          "label": "분량"
        },
        {
          "value": "40부",
          "label": "발행"
        },
        {
          "value": "우수상",
          "label": "잡지 부문",
          "note": "제12회 대학생 출판콘텐츠 공모전"
        }
      ],
      "role": "과학 분야 원고 · 레이아웃",
      "period": "2025.03 – 06",
      "link": null,
      "image": {
        "src": "assets/projects/tmde-spreads.jpg",
        "alt": "TMDE 과학 분야 펼침면 4개: AI, 이세돌 VS 알파고, 제2의 지구 화성, 실생활 속 과학",
        "width": 900,
        "height": 650
      },
      "detailImages": [
        {
          "src": "assets/projects/tmde-cover.jpg",
          "alt": "M 자리에 시그마(Σ)를 넣은 「TΣDE」 표지",
          "width": 489,
          "height": 488,
          "caption": "표지 · M을 Σ로 바꾼 「TΣDE」"
        },
        {
          "src": "assets/projects/tmde-spreads.jpg",
          "alt": "TMDE 과학 분야 펼침면 4개: AI, 이세돌 VS 알파고, 제2의 지구 화성, 실생활 속 과학",
          "width": 900,
          "height": 650,
          "caption": "과학 분야 원고 · 레이아웃(106~121쪽)"
        }
      ],
      "contentStatus": "from_portfolio_2026_11",
      "sourceNote": "뤼튼 Brand Marketer 포트폴리오·경력기술서(2026.11.30 제출본, 노션 지원 현황) · 노션 경험 재료(2026.12.04)",
      "intent": "2025년 상반기 미디어 트렌드를 한 권으로 보려는 독자를 위한 잡지에서 과학 분야 원고와 레이아웃을 맡았습니다.",
      "basis": [
        {
          "value": "10개 → 4개",
          "label": "과학 미디어 이슈 중 대표 주제"
        }
      ],
      "tools": [
        "InDesign"
      ],
      "charts": [
        {
          "section": "judgment",
          "type": "dots",
          "title": "과학 미디어 이슈 10개 중 대표 4개",
          "total": 10,
          "on": 4,
          "cols": 10,
          "names": [
            "AI는 어디까지 확장될 수 있을까?",
            "이세돌 VS 알파고",
            "제2의 지구 화성",
            "실생활 속 과학"
          ],
          "table": [
            [
              "모은 이슈",
              "10개"
            ],
            [
              "고른 주제",
              "AI는 어디까지 확장될 수 있을까? · 이세돌 VS 알파고 · 제2의 지구 화성 · 실생활 속 과학"
            ]
          ],
          "note": "고른 4편: AI는 어디까지 확장될 수 있을까? · 이세돌 VS 알파고 · 제2의 지구 화성 · 실생활 속 과학"
        }
      ]
    },
    {
      "id": "osaek",
      "name": "「오색바람개비」",
      "categories": [
        "출판"
      ],
      "desc": "서울 공원 5곳을 직접 다녀와 소개한 P-북, 대학생 출판콘텐츠 공모전 장려상",
      "displayProblem": "서울 공원 5곳을 직접 다녀와 소개한 P-북, 대학생 출판콘텐츠 공모전 장려상",
      "problem": [
        "서울에서 어느 공원에 갈지 고민하는 사람을 위해, 공원 5곳을 직접 다녀와 공원 정보와 근처 놀거리를 소개하는 P-북을 만들었습니다."
      ],
      "approach": [
        {
          "label": "내 역할",
          "text": "레이아웃 선정 · 디자인 시안 · 사진 구도, Part.3 올림픽공원 편(44~63쪽)"
        }
      ],
      "outcome": [
        "제11회 대학생 출판콘텐츠 공모전 P-Book 부문 장려상(2024.11.07, (사)출판문화학회)."
      ],
      "metrics": [
        {
          "value": "장려상",
          "label": "P-Book 부문",
          "note": "제11회 대학생 출판콘텐츠 공모전"
        },
        {
          "value": "5곳",
          "label": "직접 다녀온 서울 공원"
        }
      ],
      "role": "레이아웃 · 디자인 시안 · Part.3 올림픽공원 편",
      "period": "2023.09 – 12",
      "link": null,
      "image": {
        "src": "assets/projects/osaek-spreads.jpg",
        "alt": "「오색바람개비」 Part.3 올림픽공원 편 펼침면 4개: 잠실 여는 쪽, SEOUL OLYMPIC PARK, 평화의 문과 국기 광장, 낭만 그리고 청춘",
        "width": 1260,
        "height": 746,
        "caption": "Part.3 올림픽공원 편 펼침면",
        "showInDetail": false
      },
      "detailImages": [
        {
          "src": "assets/projects/osaek-cover.jpg",
          "alt": "「오색바람개비」 앞표지: 남산서울타워와 단풍 사진 위에 ‘다섯 명의 청춘을 담은 오색바람개비’ 제목",
          "width": 800,
          "height": 862,
          "caption": "앞표지"
        },
        {
          "src": "assets/projects/osaek-p44-45.jpg",
          "alt": "올림픽공원 조형물 사진을 반원으로 자른 잠실 편 여는 쪽",
          "width": 1600,
          "height": 884,
          "caption": "Part.3 잠실 올림픽공원 여는 쪽 (44~45쪽)"
        },
        {
          "src": "assets/projects/osaek-p48-49.jpg",
          "alt": "Chapter 01 & Jamsil Olympic 글상자와 올림픽공원 표지석 사진",
          "width": 1600,
          "height": 884,
          "caption": "Chapter 01 · 올림픽공원 (48~49쪽)"
        },
        {
          "src": "assets/projects/osaek-p50-51.jpg",
          "alt": "하늘 사진 여러 장과 SEOUL OLYMPIC PARK 제목을 배치한 펼침면",
          "width": 1600,
          "height": 884,
          "caption": "SEOUL OLYMPIC PARK (50~51쪽)"
        },
        {
          "src": "assets/projects/osaek-p56-57.jpg",
          "alt": "조각공원 조형물 사진과 소개 글을 배치한 펼침면",
          "width": 1600,
          "height": 884,
          "caption": "A Trip to Olympic · 올림픽조각공원 (56~57쪽)"
        },
        {
          "src": "assets/projects/osaek-p58-59.jpg",
          "alt": "평화의 문과 국기 광장 사진과 소개 글",
          "width": 1600,
          "height": 884,
          "caption": "World Peace Gate · The National Flag Square (58~59쪽)"
        },
        {
          "src": "assets/projects/osaek-p62-63.jpg",
          "alt": "나홀로나무 사진을 두 쪽에 걸쳐 넣은 마지막 펼침면",
          "width": 1600,
          "height": 884,
          "caption": "낭만 그리고 청춘 (62~63쪽)"
        }
      ],
      "contentStatus": "from_portfolio_2026_11",
      "sourceNote": "뤼튼 Brand Marketer 포트폴리오·경력기술서(2026.11.30 제출본, 노션 지원 현황) · 노션 경험 재료(2026.12.04) · Part.3 원본 PDF(2026.12.14 받음, 46~47쪽 지은이 소개는 개인정보라 뺌)",
      "intent": "서울에서 어느 공원에 갈지 고민하는 사람을 위해 공원 5곳을 직접 다녀와 소개했습니다.",
      "cover": {
        "type": "book",
        "pages": [
          "assets/projects/osaek-book/p00.webp",
          "assets/projects/osaek-book/p01.webp",
          "assets/projects/osaek-book/p02.webp",
          "assets/projects/osaek-book/p03.webp",
          "assets/projects/osaek-book/p04.webp",
          "assets/projects/osaek-book/p05.webp",
          "assets/projects/osaek-book/p06.webp",
          "assets/projects/osaek-book/p07.webp",
          "assets/projects/osaek-book/p08.webp",
          "assets/projects/osaek-book/p09.webp",
          "assets/projects/osaek-book/p10.webp",
          "assets/projects/osaek-book/p11.webp",
          "assets/projects/osaek-book/p12.webp",
          "assets/projects/osaek-book/p13.webp",
          "assets/projects/osaek-book/p14.webp",
          "assets/projects/osaek-book/p15.webp",
          "assets/projects/osaek-book/p16.webp",
          "assets/projects/osaek-book/p17.webp",
          "assets/projects/osaek-book/p18.webp"
        ],
        "ratio": 0.906,
        "stops": [
          1,
          5,
          13,
          17
        ],
        "caption": "Part.3 올림픽공원 편 · 44~63쪽"
      }
    },
    {
      "id": "deptsns",
      "name": "학과 공식 인스타그램",
      "categories": [
        "마케팅"
      ],
      "desc": "신구대 미디어콘텐츠과 인스타그램 10개월 운영, 카드뉴스 11개 · 직접 편집한 릴스 2편 3,085회",
      "displayProblem": "신구대 미디어콘텐츠과 인스타그램 10개월 운영, 카드뉴스 11개 · 직접 편집한 릴스 2편 3,085회",
      "tags": "학과 인스타그램 shingu_mecon 카드뉴스 릴스 Premiere Pro 신구 EXPO",
      "problem": [
        "신구대학교 미디어콘텐츠과 공식 인스타그램(@shingu_mecon)의 SNS 운영을 2025.03부터 2026.01까지 맡았습니다.",
        "학과 소식과 2025 신구 EXPO(10.22~10.24)를 알리는 카드뉴스와 릴스를 만들어야 했습니다."
      ],
      "approach": [
        {
          "label": "카드뉴스",
          "text": "학과 소식 카드뉴스 11개 기획·디자인, 2025 신구 EXPO 홍보 카드뉴스"
        },
        {
          "label": "릴스",
          "text": "릴스 3개 중 2개를 Premiere Pro로 직접 편집: 「올해 미콘과 학생회」 · 「2025 미콘과 클립 랭킹 TOP5」"
        }
      ],
      "outcome": [],
      "metrics": [
        {
          "value": "11개",
          "label": "카드뉴스"
        },
        {
          "value": "3,085회",
          "label": "직접 편집한 릴스 2편 조회",
          "note": "1,677회 · 1,408회"
        }
      ],
      "metricsNote": "인스타그램 인사이트 · 2026.11.20 기준",
      "role": "SNS 운영 · 카드뉴스 기획·디자인 · 릴스 편집",
      "period": "2025.03 – 2026.01",
      "link": "https://www.instagram.com/shingu_mecon/",
      "linkLabel": "@shingu_mecon",
      "image": {
        "src": "assets/projects/dept-expo-card.jpg",
        "alt": "2025 신구 EXPO 미디어콘텐츠과 홍보 카드뉴스 표지(2025.10.22~10.24)",
        "width": 600,
        "height": 600,
        "caption": "2025 신구 EXPO 홍보 카드뉴스 표지"
      },
      "detailImages": [
        {
          "src": "assets/projects/dept-expo-card.jpg",
          "alt": "2025 신구 EXPO 미디어콘텐츠과 홍보 카드뉴스 표지(2025.10.22~10.24)",
          "width": 600,
          "height": 600,
          "caption": "2025 신구 EXPO 홍보 카드뉴스 표지"
        },
        {
          "src": "assets/projects/dept-reel-1.jpg",
          "alt": "학과 릴스 「올해 미콘과 학생회」 표지: 일러스트 캐릭터가 계단을 오르는 장면",
          "width": 562,
          "height": 996,
          "caption": "릴스 「올해 미콘과 학생회」 · Premiere Pro 편집 · 1,677회"
        }
      ],
      "contentStatus": "from_portfolio_2026_11",
      "sourceNote": "에이피알 국내 콘텐츠 마케팅 포트폴리오 4쪽·이력서(2026.11.20 제출본, 노션 지원 현황) · 노션 경험 재료(2026.12.04). 두 번째 릴스 표지는 학생 얼굴이 나와 싣지 않음",
      "intent": "학과 소식과 2025 신구 EXPO를 학생들에게 알리는 카드뉴스와 릴스를 만들었습니다.",
      "tools": [
        "Premiere Pro",
        "인스타그램 인사이트"
      ],
      "charts": [
        {
          "section": "result",
          "type": "bars",
          "title": "직접 편집한 릴스 2편, 조회 합계 3,085회",
          "unit": "회",
          "items": [
            {
              "label": "올해 미콘과 학생회",
              "value": 1677,
              "hi": true
            },
            {
              "label": "클립 랭킹 TOP5",
              "value": 1408,
              "hi": true
            }
          ],
          "note": "인스타그램 인사이트 · 2026.11.20 기준 · 「올해 미콘과 학생회」 · 「2025 미콘과 클립 랭킹 TOP5」"
        }
      ]
    }
  ]
};
