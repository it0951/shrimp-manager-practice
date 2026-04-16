import type { MbtiType } from '../types';

/** 로드 사이클링 MBTI 16가지 캐릭터 데이터 */
export const mbtiTypes: Record<string, MbtiType> = {
  ISTJ: {
    code: 'ISTJ',
    name: '철저한 훈련 계획가',
    emoji: '📋',
    tagline: '계획 없이는 페달도 밟지 않는다',
    description:
      '훈련 로그를 빠짐없이 기록하고 시즌 계획을 완벽하게 세우는 당신. 정해진 루틴을 충실히 따르며 꾸준한 향상을 이뤄냅니다. 즉흥적인 변화보다는 검증된 방법을 신뢰합니다.',
    traits: [
      { label: '계획형', color: 'primary' },
      { label: '꼼꼼한', color: 'neutral' },
      { label: '지구력', color: 'secondary' },
    ],
    strengths: ['철저한 훈련 계획 실행', '일관된 퍼포먼스', '장거리 완주 능력'],
    weakness: '돌발 상황에 유연하게 대응하기 어려움',
    recommendedRide: '그란폰도 · 장거리 투어',
  },
  ISFJ: {
    code: 'ISFJ',
    name: '팀의 수호천사',
    emoji: '🤝',
    tagline: '팀원을 챙기며 함께 완주한다',
    description:
      '그룹 라이드에서 항상 가장 뒤처지는 팀원을 챙기는 든든한 존재. 팀의 안전과 화합을 최우선으로 생각합니다. 조용히 헌신하며 팀을 하나로 만드는 접착제 같은 라이더입니다.',
    traits: [
      { label: '배려형', color: 'secondary' },
      { label: '팀플레이어', color: 'primary' },
      { label: '안전 의식', color: 'neutral' },
    ],
    strengths: ['팀 화합 증진', '루트 안전 관리', '동료 지원'],
    weakness: '자신의 체력보다 팀을 먼저 챙기다 지침',
    recommendedRide: '팀 그룹 라이드 · 자선 센추리 라이드',
  },
  INFJ: {
    code: 'INFJ',
    name: '비전 있는 장거리 여행자',
    emoji: '🌄',
    tagline: '자전거로 세상을 바꾸는 꿈을 꾼다',
    description:
      '단순한 운동을 넘어 라이딩에서 깊은 의미를 찾는 철학적 라이더. 혼자만의 시간을 통해 큰 그림을 그리고, 사이클링의 지속 가능성과 커뮤니티 발전을 고민합니다.',
    traits: [
      { label: '사색형', color: 'secondary' },
      { label: '비전 추구', color: 'primary' },
      { label: '통찰력', color: 'neutral' },
    ],
    strengths: ['장기적 목표 설정', '깊은 집중력', '지구력 라이딩'],
    weakness: '완벽주의로 인한 번아웃 위험',
    recommendedRide: '자전거 투어링 · 솔로 울트라 라이드',
  },
  INTJ: {
    code: 'INTJ',
    name: '데이터 기반 전략가',
    emoji: '📊',
    tagline: '파워미터 없인 훈련도 없다',
    description:
      '훈련의 모든 것을 수치로 분석하는 냉철한 퍼포먼스 추구자. TSS, CTL, ATL까지 꿰고 있으며 과학적 훈련 방법론을 신봉합니다. 비효율적인 방법은 과감히 버립니다.',
    traits: [
      { label: '분석형', color: 'primary' },
      { label: '전략적', color: 'neutral' },
      { label: '독립적', color: 'secondary' },
    ],
    strengths: ['데이터 기반 훈련 최적화', '레이스 전략 수립', '자기 관리'],
    weakness: '즐거움보다 성과에 집착하는 경향',
    recommendedRide: 'TT (타임 트라이얼) · 인터벌 훈련',
  },
  ISTP: {
    code: 'ISTP',
    name: '테크니컬 메카닉',
    emoji: '🔧',
    tagline: '내 바이크는 내가 가장 잘 안다',
    description:
      '자전거 정비부터 튜닝까지 손수 해결하는 자립형 라이더. 기계적 원리를 이해하고 문제를 현장에서 즉시 해결하는 능력이 뛰어납니다. 말보다 행동이 앞서는 실용주의자.',
    traits: [
      { label: '실용적', color: 'primary' },
      { label: '정비 능숙', color: 'neutral' },
      { label: '독립형', color: 'secondary' },
    ],
    strengths: ['현장 문제 해결', '기술적 판단력', '다재다능'],
    weakness: '팀과의 소통이 부족할 수 있음',
    recommendedRide: '테크니컬 코스 · 솔로 모험 라이딩',
  },
  ISFP: {
    code: 'ISFP',
    name: '감성 라이더',
    emoji: '🌸',
    tagline: '오늘의 경치가 최고의 보상이다',
    description:
      '속도보다 풍경과 감동을 위해 달리는 감성적인 라이더. 계절의 변화를 온몸으로 느끼며 라이딩 그 자체를 삶의 예술로 여깁니다. 경쟁보다는 나만의 아름다운 라이딩을 추구합니다.',
    traits: [
      { label: '감성적', color: 'secondary' },
      { label: '자유로운', color: 'primary' },
      { label: '현재 충실', color: 'neutral' },
    ],
    strengths: ['라이딩 즐기기', '새로운 코스 탐험', '자연 감수성'],
    weakness: '경쟁적 상황에서 동기 유지 어려움',
    recommendedRide: '파노라마 루트 · 경치 좋은 센추리',
  },
  INFP: {
    code: 'INFP',
    name: '자유로운 영혼의 탐험가',
    emoji: '✨',
    tagline: '자전거는 내 영혼의 자유 그 자체',
    description:
      '라이딩에서 자기 자신을 발견하는 이상주의적 라이더. 특정 목적지보다는 여정 자체에 의미를 두며, 자신만의 라이딩 철학을 갖고 있습니다. 진정성 있는 경험을 추구합니다.',
    traits: [
      { label: '이상주의', color: 'secondary' },
      { label: '창의적', color: 'primary' },
      { label: '감성 충만', color: 'neutral' },
    ],
    strengths: ['개인적 성취감', '창의적 루트 발굴', '깊은 내면 동기'],
    weakness: '현실적인 훈련 계획 실행이 약함',
    recommendedRide: '자유 투어 · 친환경 바이크패킹',
  },
  INTP: {
    code: 'INTP',
    name: '사이클링 이론가',
    emoji: '🔬',
    tagline: '에어로 다이나믹스와 파워 존을 꿰뚫다',
    description:
      '사이클링의 물리학과 생리학을 깊이 탐구하는 지식형 라이더. 새로운 훈련 이론을 직접 실험해보고 분석합니다. 실전보다 연구가 재미있을 때도 있는 독특한 매력의 라이더.',
    traits: [
      { label: '논리적', color: 'primary' },
      { label: '탐구형', color: 'neutral' },
      { label: '독창적', color: 'secondary' },
    ],
    strengths: ['훈련 이론 이해', '독창적 접근법', '문제 분석'],
    weakness: '이론과 실전 사이의 간극',
    recommendedRide: '테스트 라이딩 · 실험적 훈련',
  },
  ESTP: {
    code: 'ESTP',
    name: '스프린트 킹',
    emoji: '⚡',
    tagline: '마지막 200m, 내가 제일 빠르다',
    description:
      '순간적인 판단과 폭발적인 스프린트로 승부를 결정짓는 타고난 레이서. 현장 감각이 뛰어나고 위기를 기회로 바꾸는 능력이 있습니다. 레이스의 흥분과 스릴을 즐깁니다.',
    traits: [
      { label: '폭발적', color: 'primary' },
      { label: '순발력', color: 'neutral' },
      { label: '모험 추구', color: 'secondary' },
    ],
    strengths: ['스프린트 능력', '순간 판단력', '레이스 감각'],
    weakness: '장거리 페이스 관리 부족',
    recommendedRide: '크리테리엄 · 단거리 레이스',
  },
  ESFP: {
    code: 'ESFP',
    name: '라이딩 파티 주최자',
    emoji: '🎉',
    tagline: '함께라면 어떤 언덕도 즐겁다',
    description:
      '라이딩을 축제로 만드는 에너지 넘치는 사교적 라이더. 새로운 사람들과 쉽게 어울리며 그룹의 분위기를 밝게 만듭니다. 힘든 구간도 웃음과 응원으로 함께 극복합니다.',
    traits: [
      { label: '활기찬', color: 'primary' },
      { label: '사교적', color: 'secondary' },
      { label: '즉흥적', color: 'neutral' },
    ],
    strengths: ['팀 분위기 메이커', '초보자 환영', '그룹 동기부여'],
    weakness: '진지한 훈련 집중도 부족',
    recommendedRide: '펀 라이드 · 사이클링 이벤트',
  },
  ENFP: {
    code: 'ENFP',
    name: '열정적인 챌린저',
    emoji: '🚀',
    tagline: '새로운 도전이 없으면 지루하다',
    description:
      '매 시즌 새로운 도전을 찾아 나서는 열정 가득한 라이더. 아이언맨 트라이애슬론에서 그란폰도, 바이크패킹까지 안 해본 것이 없습니다. 가능성을 보고 달려드는 에너지가 매력입니다.',
    traits: [
      { label: '열정적', color: 'primary' },
      { label: '도전 추구', color: 'secondary' },
      { label: '창의적', color: 'neutral' },
    ],
    strengths: ['새로운 동기 창출', '다양한 경험', '팀 영감 제공'],
    weakness: '한 가지에 오래 집중하기 어려움',
    recommendedRide: '그란폰도 · 바이크패킹 · 멀티스포츠',
  },
  ENTP: {
    code: 'ENTP',
    name: '전술 토론 전문가',
    emoji: '💬',
    tagline: '레이스 전술은 내가 제일 잘 알아',
    description:
      '레이스 후 전술 분석 토론이 라이딩만큼 즐거운 이론파 라이더. 기존의 방법에 의문을 품고 더 나은 전략을 끊임없이 고민합니다. 논쟁을 즐기며 새로운 아이디어로 팀을 자극합니다.',
    traits: [
      { label: '토론 좋아함', color: 'primary' },
      { label: '전략적', color: 'neutral' },
      { label: '혁신 추구', color: 'secondary' },
    ],
    strengths: ['레이스 전술 분석', '새로운 아이디어', '팀 자극'],
    weakness: '계획 실행보다 토론에 시간 낭비',
    recommendedRide: '로드 레이스 · 전술 그룹 라이드',
  },
  ESTJ: {
    code: 'ESTJ',
    name: '그룹 라이드 리더',
    emoji: '🚩',
    tagline: '출발 시간, 루트, 페이스 — 내가 정한다',
    description:
      '그룹 라이드를 체계적으로 이끄는 카리스마 리더. 안전 규칙을 철저히 지키고 효율적인 페이스 관리로 팀 전체를 목적지까지 이끕니다. 책임감이 강하고 결단력이 있습니다.',
    traits: [
      { label: '리더십', color: 'primary' },
      { label: '체계적', color: 'neutral' },
      { label: '책임감', color: 'secondary' },
    ],
    strengths: ['그룹 관리', '규칙 준수', '목표 달성'],
    weakness: '융통성이 부족하고 지나치게 통제적일 수 있음',
    recommendedRide: '조직적 그룹 라이드 · 클럽 이벤트',
  },
  ESFJ: {
    code: 'ESFJ',
    name: '따뜻한 커뮤니티 빌더',
    emoji: '💛',
    tagline: '모두가 웃으며 완주하는 게 최고다',
    description:
      '사이클링 클럽의 분위기와 커뮤니티를 가꾸는 따뜻한 라이더. 신입 회원을 환영하고 소외되는 사람 없이 모두가 함께하도록 노력합니다. 라이딩 이후의 친목도 중요하게 생각합니다.',
    traits: [
      { label: '커뮤니티 중심', color: 'secondary' },
      { label: '배려 깊음', color: 'primary' },
      { label: '조화 추구', color: 'neutral' },
    ],
    strengths: ['커뮤니티 유지', '신뢰 관계 구축', '팀 화합'],
    weakness: '갈등을 피하다 중요한 피드백을 못 줌',
    recommendedRide: '클럽 라이드 · 자선 이벤트',
  },
  ENFJ: {
    code: 'ENFJ',
    name: '동기부여 코치',
    emoji: '🌟',
    tagline: '너도 할 수 있어, 내가 옆에 있잖아',
    description:
      '팀원 모두의 잠재력을 끌어내는 천생 코치형 라이더. 개인의 목표를 파악하고 맞춤형 조언으로 성장을 돕습니다. 레이스보다 팀원의 발전을 보는 것이 더 큰 보람입니다.',
    traits: [
      { label: '코치형', color: 'primary' },
      { label: '공감 능력', color: 'secondary' },
      { label: '영감 제공', color: 'neutral' },
    ],
    strengths: ['팀원 성장 지원', '목표 설정 도움', '동기 유지'],
    weakness: '자신의 훈련보다 타인 지원에 에너지 소진',
    recommendedRide: '코칭 그룹 · 초보자 육성 라이드',
  },
  ENTJ: {
    code: 'ENTJ',
    name: '레이스 전략 사령관',
    emoji: '👑',
    tagline: '포디엄에 오르는 것만이 목표다',
    description:
      '승리를 위해 모든 것을 전략적으로 접근하는 카리스마 레이서. 팀 전술을 진두지휘하고 상황 변화에 빠르게 대응합니다. 높은 목표를 세우고 강한 의지로 달성하는 타고난 챔피언.',
    traits: [
      { label: '승부 근성', color: 'primary' },
      { label: '카리스마', color: 'neutral' },
      { label: '전략가', color: 'secondary' },
    ],
    strengths: ['레이스 전술 지휘', '팀 이끌기', '목표 달성 의지'],
    weakness: '너무 승부 지향적으로 팀원과 마찰 가능',
    recommendedRide: '로드 레이스 · 스테이지 레이스',
  },
};
