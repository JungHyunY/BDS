# BDS Unslop & Craft Design Guidelines

이 문서는 **Blueward Design System (BDS)**의 컴포넌트 개발, 쇼케이스 구축, 신규 기능 확장 시 AI 생성 스타일의 저품질 클리셰(Slop)를 방지하고 엔터프라이즈급 신뢰성과 정밀한 완성도(Craft)를 유지하기 위한 공식 가이드라인입니다.

---

## 1. BDS의 핵심 정체성 (Core Identity)

BDS는 **Blue Chip Trust**(엔터프라이즈 신뢰성)와 **Forward DX Momentum**(직관적인 AIOps 및 SAP Fiori 워크플로우 생산성)을 지향합니다.
- **Chrome은 차분하게 (Quiet Chrome)**: 네비게이션, 프레임, 테이블 헤더, 필터바 등 크롬 영역은 절제된 뉴트럴 톤(`slate-800/900`, `gray-100/200`)을 사용하며, 스스로 빛나거나 주목을 끌지 않습니다.
- **풍부함은 데이터와 핵심 상태에 (Richness in Data & State)**: 컬러와 시각적 강조는 KPI 메트릭, 이상 징후 감지 상태 비콘, 실시간 차트 등 사용자가 즉시 판단해야 하는 1~2개의 핵심 데이터 영역에만 집중합니다.

---

## 2. Slop Signs to Ban (BDS 배제 원칙)

| 범주 | 금지되는 Slop 패턴 | BDS 표준 대안 (Craft Standard) |
| :--- | :--- | :--- |
| **Glow / Blur** | 카드 테두리 및 버튼의 과도한 네온 블루 발광(`drop-shadow-[0_0_15px_...]`, `box-shadow`) | 차분하고 얇은 1px 경계선(`border-slate-800` / `border-slate-200`) 및 0.5px subtle highlight |
| **Gradients** | 배경 전체 및 버튼 텍스트의 2~3색 무지개/퍼플 그라디언트 | 솔리드 컬러 또는 극히 미세한 단일 톤 명도 차이(1~2% 틴트) |
| **Emojis & Badges** | 모든 라벨 및 배지에 붙는 장식용 이모지 (`✨ New`, `🚀 Deploy`, `🔥 Error`) | Lucide 기반의 정밀한 선형 아이콘(16px, 1.5px stroke) 및 직관적인 텍스트 라벨 |
| **Card Stacking** | 카드 안에 카드, 둥근 모서리가 중첩되는 카드 인형(Russian doll) 구조 | 단일 레벨 표면 + 1px 디바이더 선을 활용한 평면적 정보 구획 |
| **Uppercase Tracking** | 일반 텍스트나 긴 라벨에 적용된 과도한 자간의 대문자 표기(`tracking-widest uppercase`) | 가독성 높은 Pretendard 기반 Sentence case 또는 약어 한정 소폭 자간 적용 |
| **Pulsing Animation** | 일반 상태 뱃지 및 로고의 무분별한 `animate-pulse` / `animate-spin` | 실제 긴급 경보(Critical Alert) 비콘 1개에만 정밀하게 제한 |

---

## 3. 9-Pass Unslopping Review Process

BDS 컴포넌트 및 대시보드 화면을 제작/리팩토링할 때는 아래 9단계를 순서대로 검증합니다.

1. **Spacing (리듬 및 그리드)**
   - 4px 기준 8-point 그리드 준수 (`gap-2`, `gap-4`, `p-4`, `p-6`). 임의의 pixel 패딩(`p-[13px]`) 금지.
   - 정보 밀도가 높은 엔터프라이즈 환경에 맞춘 최적의 여백비율 설정.
2. **Color (팔레트 절제)**
   - 배경/서피스는 차분한 다크/라이트 뉴트럴 톤.
   - Primary Blue(`--bds-primary`: `#2563EB` 또는 `#1E40AF`)는 1차 액션 버튼 및 선택 상태에만 엄격히 제한.
3. **Icons (아이콘 순도)**
   - 장식 목적의 아이콘 제거. 행동(Action) 또는 상태(Status)를 보조하는 기능적 아이콘만 16px/20px 일관 크기로 사용.
4. **Copy (텍스트 절제)**
   - 마케팅 과장 문구 배제. 직관적이고 정확한 엔터프라이즈/시스템 용어 사용.
5. **Type (타이포그래피 위계)**
   - 제목, 본문, 메트릭 숫자의 크기/두께 위계를 명확히 분리 (Pretendard + JetBrains Mono).
6. **Layout (구조적 안정성)**
   - BDS v1.2 Grid Layout(12열 반응형 및 Auto-fit deck)을 사용하여 화면 너비 변화 시 콘텐츠 왜곡 방지.
7. **Details (미세 완성도)**
   - 테두리 코너 반경(`rounded-md`, `rounded-lg`)의 일관성 유지. 중첩 요소의 모서리 곡률 비례 계산.
8. **Visuals (콘텐츠 중심 시각화)**
   - 추상적인 3D 그래픽이나 장식용 일러스트 대신 실제 데이터 차트, 노드 맵, 상태 테이블로 승부.
9. **Motion (신중한 마이크로 인터랙션)**
   - 150ms~200ms 미만의 절제된 트랜지션(`transition-colors`, `transition-opacity`). 사용자 주의를 분산시키는 거대한 모션 제거.
