export const bdsColors = {
  brand: {
    primary: {
      name: 'Blueward Core Blue',
      hex: '#0066FF',
      rgb: '0, 102, 255',
      desc: '메인 브랜드 아이덴티티, 핵심 액션, 신뢰성(Trust) 및 우량 가치(Blue Chip) 상징'
    },
    electric: {
      name: 'Forward Electric Cyan',
      hex: '#00C2FF',
      rgb: '0, 194, 255',
      desc: '디지털 혁신, 미래 방향성(-ward), 능동적 인터랙션 및 첨단 클라우드 기술 상징'
    }
  },
  sapphireDark: {
    950: { name: 'Void Dark', hex: '#060B18', desc: '루트 캔버스 베이스' },
    900: { name: 'Deep Sapphire', hex: '#0B132B', desc: '메인 다크 서피스' },
    850: { name: 'Elevated Sapphire', hex: '#111C3D', desc: '플로팅 카드 레이어' },
    800: { name: 'Divider Navy', hex: '#1C284E', desc: '기본 다크 외곽선' }
  },
  lightSurface: {
    canvas: { name: 'Light Canvas', hex: '#F8FAFC', desc: '라이트 모드 배경' },
    card: { name: 'Pure White Card', hex: '#FFFFFF', desc: '메인 화이트 카드 컨테이너' },
    border: { name: 'Border Slate', hex: '#E2E8F0', desc: '라이트 모드 외곽선' },
    muted: { name: 'Muted Slate', hex: '#F1F5F9', desc: '입력 필드 배경' }
  },
  semantic: {
    success: { name: 'Success Mint', hex: '#10B981', desc: '정상 상태, 색인 완료' },
    warning: { name: 'Warning Amber', hex: '#F59E0B', desc: '주의, 처리 대기' },
    danger: { name: 'Danger Rose', hex: '#EF4444', desc: '오류, 장애 발생' },
    ai: { name: 'AI Purple', hex: '#8B5CF6', desc: 'AI 자율 추론, 신경망 분석' }
  }
};

export const colors = bdsColors;
export const theme = bdsColors;
