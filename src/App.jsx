import { useState } from 'react'

// ─── 프로젝트 생성 (Step 1 & 2) ─────────────────────────────────────────────

// ─── 문서 분석 화면 ──────────────────────────────────────────────────────────
const DETECTION_ITEMS = [
  {
    id: 1,
    category: 'Business',
    categoryClass: 'bg-secondary-container text-on-secondary-container',
    level: 'LV.3 Detected',
    levelClass: 'text-primary',
    title: '정산 수수료율 노출',
    desc: '협의된 구체적 수수료 금액은 외부 유출 시 경영상 손실을 초래할 수 있습니다.',
  },
  {
    id: 2,
    category: 'Personal',
    categoryClass: 'bg-tertiary-container text-on-tertiary-container',
    level: 'LV.2 Detected',
    levelClass: 'text-primary',
    title: '개인 연락처 정보',
    desc: '홍길동 차장의 전화번호가 노출되었습니다. 마스킹 처리를 권장합니다.',
  },
  {
    id: 3,
    category: 'Technical',
    categoryClass: 'bg-error-container text-on-error-container',
    level: 'LV.1 High Alert',
    levelClass: 'text-error',
    title: '인프라 관리자 계정 정보',
    desc: '시스템 패스워드가 평문으로 포함되어 있습니다. 즉각적인 삭제가 필요합니다.',
  },
]

const DOC_CONTENT = {
  L3: {
    fee: '수수료율 기존 15원에서 12원 인하',
    amount: '예상 월 거래액 50억 2,300만원',
    contact: '홍길동 차장 (010-1234-5678)',
    showCredential: true,
  },
  L2: {
    fee: '업계 표준 수준으로 책정된 수수료율',
    amount: '50억원대 월 거래 규모',
    contact: '홍길동 차장 (영업팀 문의)',
    showCredential: false,
  },
  L1: {
    fee: '계약 조건에 따라 설정된 수수료율',
    amount: '대규모 거래 진행 중',
    contact: '담당 부서 문의',
    showCredential: false,
  },
}

function DocumentAnalyzePage({ onBack }) {
  const [activeLevel, setActiveLevel] = useState('L3')
  const [approved, setApproved] = useState(false)
  const content = DOC_CONTENT[activeLevel]
  const isL3 = activeLevel === 'L3'

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* ── 좌측: 문서 프리뷰 ── */}
      <section className="flex-1 flex flex-col bg-surface overflow-hidden">
        {/* 탭 바 */}
        <div className="px-6 py-3 flex items-center justify-between bg-surface-container-low border-b border-outline-variant/15 shrink-0">
          <div className="flex p-1 bg-surface-variant/30 rounded-lg gap-0.5">
            {['L3', 'L2', 'L1'].map((lv) => (
              <button
                key={lv}
                onClick={() => setActiveLevel(lv)}
                className={`px-5 py-2 text-xs font-bold rounded-md transition-all ${
                  activeLevel === lv
                    ? 'bg-white shadow-sm text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {lv === 'L3' ? 'L3 원본' : lv === 'L2' ? 'L2 실무자' : 'L1 열람자'}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-outline-variant/20 shadow-sm">
            <span className="material-symbols-outlined text-lg text-primary">description</span>
            <span className="text-xs font-semibold text-primary">가맹점_계약_현황.pdf</span>
          </div>
        </div>

        {/* 문서 캔버스 */}
        <div
          className="flex-1 p-10 overflow-y-auto flex justify-center"
          style={{
            backgroundImage: 'radial-gradient(#e0e3e6 0.5px, transparent 0.5px), radial-gradient(#e0e3e6 0.5px, #ffffff 0.5px)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 10px 10px',
          }}
        >
          <div className="w-full max-w-3xl bg-white shadow-xl min-h-[900px] p-12 border border-outline-variant/10 relative">
            {/* 상단 컬러 바 */}
            <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(135deg, #031635, #1a2b4b)' }} />

            {/* 문서 헤더 */}
            <div className="flex justify-between mb-10">
              <div>
                <h2 className="text-2xl font-headline font-extrabold text-primary mb-2">공동업무 협약안</h2>
                <p className="text-sm text-on-surface-variant">PayCore Nexus Enterprise Solution</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-outline uppercase tracking-tighter">Document ID</p>
                <p className="text-xs font-mono text-primary">PC-2025-AG-7721</p>
              </div>
            </div>

            <div className="space-y-8 text-on-surface leading-relaxed">
              {/* 제 1조 */}
              <section>
                <h3 className="text-sm font-bold text-primary mb-3">제 1조 (목적)</h3>
                <p className="text-sm">본 협약은 'PayCore'와 '협력사' 간의 오픈뱅킹 3.0 연동 및 결제 수수료 정산 체계를 확립함을 목적으로 한다.</p>
              </section>

              {/* 제 2조 */}
              <section>
                <h3 className="text-sm font-bold text-primary mb-3">제 2조 (상업적 조건)</h3>
                <div className="p-6 bg-surface-container-low rounded-xl space-y-4 border-l-4 border-primary">
                  <p className="text-sm">
                    1. 정산 수수료: 본 계약 체결 시점부터{' '}
                    {isL3
                      ? <mark className="bg-yellow-200/80 px-1.5 py-0.5 rounded text-primary font-semibold border-b-2 border-yellow-400">{content.fee}</mark>
                      : <span className="font-semibold">{content.fee}</span>
                    }{' '}된 요율을 적용하기로 합의하였다.
                  </p>
                  <p className="text-sm">
                    2. 거래 규모 예측: 2025년 하반기 기준{' '}
                    {isL3
                      ? <mark className="bg-yellow-200/80 px-1.5 py-0.5 rounded text-primary font-semibold border-b-2 border-yellow-400">{content.amount}</mark>
                      : <span className="font-semibold">{content.amount}</span>
                    }을 목표로 시스템 가용성을 확보한다.
                  </p>
                </div>
              </section>

              {/* 제 3조 */}
              <section>
                <h3 className="text-sm font-bold text-primary mb-3">제 3조 (보안 및 기술 지원)</h3>
                <div className="space-y-4">
                  <p className="text-sm">
                    본 프로젝트의 담당자는{' '}
                    {isL3
                      ? <mark className="bg-slate-200/80 px-1.5 py-0.5 rounded text-primary font-semibold border-b-2 border-slate-400">{content.contact}</mark>
                      : <span className="font-semibold">{content.contact}</span>
                    }이며, 인프라 접근을 위한 초기 자격 증명은 다음과 같다.
                  </p>
                  {content.showCredential && (
                    <div className="p-4 bg-primary text-white rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined opacity-50">vpn_key</span>
                        <code className="text-xs font-mono">
                          <mark className="bg-primary-container text-on-primary-container px-1 rounded">관리자 ID: admin / PW: PG2025!</mark>
                        </code>
                      </div>
                      <span className="text-[10px] font-bold text-primary-fixed-dim uppercase">Security Token Detected</span>
                    </div>
                  )}
                </div>
              </section>

              {/* 제 4조 */}
              <section>
                <h3 className="text-sm font-bold text-primary mb-3">제 4조 (비밀유지)</h3>
                <p className="text-sm text-on-surface-variant italic">이하 본문 생략 - 상세 내용은 PayCore Vault 중앙 관리 시스템 내 보안 등급에 따라 열람이 제한될 수 있습니다.</p>
              </section>
            </div>

            {/* 워터마크 */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
              <div className="rotate-[-35deg] text-9xl font-black text-primary">ARCHITECT VAULT</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 우측: AI 분석 패널 ── */}
      <section className="w-[400px] bg-white border-l border-outline-variant/15 flex flex-col shadow-2xl z-10 shrink-0">
        {/* 헤더 */}
        <div className="p-6 border-b border-outline-variant/10 shrink-0">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse" />
            <h3 className="text-sm font-bold text-primary">AI 실시간 탐지 결과</h3>
          </div>
          <p className="text-xs text-on-surface-variant">{DETECTION_ITEMS.length}개의 보안 취약 항목이 발견되었습니다.</p>
        </div>

        {/* 탐지 항목 + AI 제안 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="text-[10px] font-bold text-outline uppercase tracking-widest mb-2">AI 탐지 항목</div>

          {DETECTION_ITEMS.map((item) => (
            <div key={item.id} className="p-4 bg-surface-container-low rounded-xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-outline-variant/20">
              <div className="flex justify-between items-start mb-2">
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-sm uppercase ${item.categoryClass}`}>{item.category}</span>
                <span className={`text-[10px] font-bold ${item.levelClass}`}>{item.level}</span>
              </div>
              <p className="text-xs font-bold text-primary mb-1">{item.title}</p>
              <p className="text-[11px] text-on-surface-variant">{item.desc}</p>
            </div>
          ))}

          {/* AI 제안 */}
          <div className="mt-6 pt-6 border-t border-outline-variant/20">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
              <span className="text-xs font-bold text-primary">AI 제안</span>
            </div>
            <div className="p-4 bg-primary text-white rounded-2xl rounded-tl-none shadow-xl mb-4">
              <p className="text-xs leading-relaxed">금융 정보 유출 방지를 위해 수수료 관련 수치 데이터를 L3 전용으로 설정하고, L1/L2 열람자에게는 마스킹 처리할 것을 제안합니다.</p>
            </div>

            {approved ? (
              <div className="py-3 bg-tertiary-container/20 text-on-tertiary-container text-xs font-bold rounded-lg text-center border border-on-tertiary-container/20">
                ✓ 승인 완료 — 레벨별 뷰가 생성되었습니다
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setApproved(true)}
                  className="col-span-2 py-2.5 text-white text-xs font-bold rounded-lg shadow-md hover:opacity-90 transition-opacity"
                  style={{ background: 'linear-gradient(135deg, #031635, #1a2b4b)' }}
                >
                  승인 (Approve)
                </button>
                <button className="py-2.5 bg-surface-container-high text-primary text-xs font-bold rounded-lg hover:bg-surface-variant transition-colors">
                  수정 후 승인
                </button>
                <button onClick={onBack} className="py-2.5 border border-outline-variant/30 text-on-surface-variant text-xs font-bold rounded-lg hover:bg-surface-container-low transition-colors">
                  취소
                </button>
              </div>
            )}
          </div>
        </div>

        {/* AI 채팅 */}
        <div className="p-5 bg-surface-container-low border-t border-outline-variant/15 shrink-0">
          <div className="relative">
            <input
              className="w-full pl-4 pr-12 py-3 bg-white border border-outline-variant/20 rounded-xl text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              placeholder="AI에게 추가 지시..."
              type="text"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-container rounded-lg transition-colors">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            <span className="text-[10px] bg-white px-2 py-1 rounded border border-outline-variant/10 text-on-surface-variant cursor-pointer hover:bg-surface-container transition-colors">수수료만 가려줘</span>
            <span className="text-[10px] bg-white px-2 py-1 rounded border border-outline-variant/10 text-on-surface-variant cursor-pointer hover:bg-surface-container transition-colors">전화번호 요약</span>
          </div>
        </div>
      </section>
    </div>
  )
}

const INITIAL_MEMBERS = [
  { id: 1, name: '강민준', title: '차장', email: 'mj.kang@paycore.com', dept: '전략기획팀', level: 'L3', canUpload: true },
  { id: 2, name: '이윤지', title: '과장', email: 'yj.lee@paycore.com', dept: '보안관리팀', level: 'L2', canUpload: true },
  { id: 3, name: '김서우', title: '대리', email: 'sw.kim@paycore.com', dept: '브랜드디자인팀', level: 'L1', canUpload: false },
]

const LEVEL_COLORS = {
  L1: 'bg-slate-100 text-slate-600',
  L2: 'bg-secondary-container text-on-secondary-container',
  L3: 'bg-primary text-white',
}

function Stepper({ current }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <span className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
          current === 1 ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant'
        }`}>01</span>
        <span className={`text-sm font-bold ${current === 1 ? 'text-primary' : 'text-on-surface-variant'}`}>기본 정보 입력</span>
      </div>
      <div className="w-12 h-px bg-outline-variant mx-1"></div>
      <div className="flex items-center gap-2">
        <span className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
          current === 2 ? 'bg-primary text-white shadow-lg' : 'bg-surface-container-high text-on-surface-variant'
        }`}>02</span>
        <span className={`text-sm font-bold ${current === 2 ? 'text-primary' : 'text-on-surface-variant'}`}>멤버 및 권한 설정</span>
      </div>
    </div>
  )
}

function ProjectCreatePage({ onCancel }) {
  const [step, setStep] = useState(1)
  const [members, setMembers] = useState(INITIAL_MEMBERS)

  const updateMember = (id, field, value) => {
    setMembers((prev) => prev.map((m) => m.id === id ? { ...m, [field]: value } : m))
  }

  const removeMember = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <div className="p-8 flex flex-col items-center w-full">

      {/* ── Step 1 ── */}
      {step === 1 && (
        <>
          <header className="w-full max-w-4xl mb-10">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight">새 프로젝트 생성</h2>
                <p className="text-on-surface-variant mt-1">보안 금고에 새로운 프로젝트 저장소를 생성합니다.</p>
              </div>
              <Stepper current={1} />
            </div>

            {/* AI Smart Fill Banner */}
            <div className="relative overflow-hidden rounded-xl p-8 shadow-lg shadow-primary/10" style={{ background: 'linear-gradient(135deg, #031635 0%, #1a2b4b 100%)' }}>
              <div className="relative z-10 flex items-center justify-between gap-6">
                <div className="max-w-md">
                  <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full mb-3 backdrop-blur-md">
                    <span className="material-symbols-outlined text-white text-sm">auto_awesome</span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">AI SMART FILL</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">문서를 업로드하면 AI가 프로젝트 정보를 자동으로 추출합니다</h3>
                  <p className="text-blue-200 text-sm leading-relaxed">제안서나 기획안 PDF를 드래그 앤 드롭 하세요. 프로젝트 명칭, 기간, 목표를 즉시 파악합니다.</p>
                </div>
                <button className="flex flex-col items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/20 px-8 py-6 rounded-xl transition-all duration-300 group shrink-0">
                  <span className="material-symbols-outlined text-white text-3xl group-hover:scale-110 transition-transform">upload_file</span>
                  <span className="text-white text-sm font-semibold">파일 업로드</span>
                </button>
              </div>
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
            </div>
          </header>

          <section className="w-full max-w-4xl bg-white rounded-xl p-10 shadow-sm border border-slate-200">
            <form className="space-y-10">
              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-1">
                  <label className="block text-sm font-bold text-primary mb-1">프로젝트명</label>
                  <p className="text-xs text-on-surface-variant">식별 가능한 고유한 명칭을 입력하세요.</p>
                </div>
                <div className="col-span-2">
                  <input
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-slate-400 font-medium"
                    placeholder="예: 오픈뱅킹 3.0 연동 모듈 개발"
                    type="text"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-1">
                  <label className="block text-sm font-bold text-primary mb-1">프로젝트 기간</label>
                  <p className="text-xs text-on-surface-variant">착수일과 예상 종료일을 설정합니다.</p>
                </div>
                <div className="col-span-2 flex items-center gap-4">
                  <div className="relative flex-1">
                    <input className="w-full px-4 py-3 pl-10 rounded-lg bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/20 text-on-surface font-medium" type="date" />
                    <span className="material-symbols-outlined absolute left-3 top-3.5 text-on-surface-variant text-sm">calendar_today</span>
                  </div>
                  <span className="text-on-surface-variant font-bold">~</span>
                  <div className="relative flex-1">
                    <input className="w-full px-4 py-3 pl-10 rounded-lg bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/20 text-on-surface font-medium" type="date" />
                    <span className="material-symbols-outlined absolute left-3 top-3.5 text-on-surface-variant text-sm">calendar_today</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-1">
                  <label className="block text-sm font-bold text-primary mb-1">프로젝트 개요</label>
                  <p className="text-xs text-on-surface-variant">주요 목표와 범위를 간략히 기술하세요.</p>
                </div>
                <div className="col-span-2">
                  <textarea
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-highest border-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-slate-400 font-medium resize-none"
                    placeholder="프로젝트에 대한 세부 내용을 입력해 주세요."
                    rows={4}
                  />
                </div>
              </div>
            </form>
          </section>

          <footer className="w-full max-w-4xl flex items-center justify-between mt-8 mb-12">
            <button onClick={onCancel} className="px-8 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-high font-bold transition-all flex items-center gap-2">
              <span className="material-symbols-outlined">close</span>
              취소
            </button>
            <div className="flex gap-4">
              <button className="px-8 py-3 rounded-lg bg-surface-container-high text-on-surface font-bold hover:bg-surface-variant transition-all flex items-center gap-2">
                <span className="material-symbols-outlined">save</span>
                임시 저장
              </button>
              <button
                onClick={() => setStep(2)}
                className="px-12 py-3 rounded-lg text-white font-bold hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                style={{ background: 'linear-gradient(to right, #031635, #1a2b4b)' }}
              >
                다음 단계
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </footer>
        </>
      )}

      {/* ── Step 2 ── */}
      {step === 2 && (
        <>
          <header className="w-full max-w-5xl mb-8">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight">새 프로젝트 생성</h2>
                <p className="text-on-surface-variant mt-1">프로젝트에 참여할 멤버를 추가하고 권한을 설정합니다.</p>
              </div>
              <Stepper current={2} />
            </div>

            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-2xl font-bold text-primary">프로젝트 멤버 관리</h3>
                <p className="text-on-surface-variant text-sm mt-1">보안 레벨과 업로드 권한을 멤버별로 설정하세요.</p>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg shadow-lg hover:opacity-90 transition-all font-medium text-sm" style={{ background: 'linear-gradient(135deg, #031635, #1a2b4b)' }}>
                <span className="material-symbols-outlined text-[18px]">person_add</span>
                멤버 추가
              </button>
            </div>
          </header>

          {/* Member Table */}
          <section className="w-full max-w-5xl space-y-6">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">멤버 정보</th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">부서</th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">보안 레벨</th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-center">업로드 권한</th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${LEVEL_COLORS[m.level]}`}>
                            {m.name[0]}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-primary">{m.name} {m.title}</p>
                            <p className="text-xs text-on-surface-variant">{m.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-on-surface">{m.dept}</span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={m.level}
                          onChange={(e) => updateMember(m.id, 'level', e.target.value)}
                          className="bg-surface-container-highest border-none text-sm rounded-lg px-3 py-2 focus:ring-1 focus:ring-primary/20 transition-all font-medium text-primary"
                        >
                          <option value="L1">L1 · 일반</option>
                          <option value="L2">L2 · 실무</option>
                          <option value="L3">L3 · 전권</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <label className="inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={m.canUpload}
                            onChange={(e) => updateMember(m.id, 'canUpload', e.target.checked)}
                          />
                          <div className="relative w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => removeMember(m.id)} className="text-on-surface-variant hover:text-error transition-colors">
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Level Description Cards */}
            <div className="grid grid-cols-3 gap-5">
              <div className="bg-surface-container-low rounded-xl p-5 space-y-2">
                <span className="text-xs font-bold px-2 py-1 bg-surface-variant text-on-surface-variant rounded uppercase">L1 · 일반</span>
                <p className="text-sm font-semibold text-on-surface pt-1">조회 및 열람 권한</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">부여된 문서를 열람하고 코멘트를 남길 수 있습니다. 문서 업로드 및 수정 권한은 제한됩니다.</p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-5 space-y-2">
                <span className="text-xs font-bold px-2 py-1 bg-secondary-container text-on-secondary-container rounded uppercase">L2 · 실무</span>
                <p className="text-sm font-semibold text-on-surface pt-1">수정 및 업로드 권한</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">문서의 업로드, 수정 및 저장이 가능합니다. 프로젝트 멤버 관리 권한은 없습니다.</p>
              </div>
              <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 space-y-2">
                <span className="text-xs font-bold px-2 py-1 bg-primary text-white rounded uppercase">L3 · 전권</span>
                <p className="text-sm font-bold text-primary pt-1">마스터 관리 권한</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">프로젝트 삭제, 멤버 추가/제외 및 모든 문서에 대한 완전한 통제 권한을 가집니다.</p>
              </div>
            </div>
          </section>

          <footer className="w-full max-w-5xl flex items-center justify-between mt-10 mb-12 pt-8 border-t border-surface-container-highest">
            <button onClick={() => setStep(1)} className="flex items-center gap-2 px-6 py-3 text-on-surface-variant hover:text-primary transition-colors font-medium">
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              이전 단계
            </button>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-surface-container-high text-on-surface font-bold rounded-lg hover:bg-surface-variant transition-all flex items-center gap-2">
                <span className="material-symbols-outlined">save</span>
                임시 저장
              </button>
              <button
                onClick={onCancel}
                className="px-10 py-3 text-white font-bold rounded-lg shadow-xl hover:scale-[1.02] transition-all"
                style={{ background: 'linear-gradient(135deg, #031635, #1a2b4b)' }}
              >
                프로젝트 생성 완료
              </button>
            </div>
          </footer>
        </>
      )}

    </div>
  )
}


const PROJECTS = [
  {
    id: 1,
    status: 'active',
    statusLabel: '진행중',
    name: '오픈뱅킹 3.0 연동',
    progress: 60,
    stage: '분석',
    period: '2024.06.15 ~ 2025.03.20',
    docCount: 5,
    pendingCount: 1,
    members: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdObvIxHA_w95kdA0ci86-8xNLt5oZxd6Fz_lZXGuDirZpFeWIb2YplSn7KjzSfk6P_XLwnI5pDsAVW74WP4jZPoukR7GgpUZR1dpi0Bft0hH9VZofAl9vxtgiKjGbBB88KVEP1mCTmVrklQ6Pj-S_9vCMGJFlfq208SegGPc5FFhDwxrqVq056lWm461KA9LMNhs4bSAK2xIrm-abUqE7e_LU2ISMIAJJHw7l2bW8Yy9MUCgEZQvfKKrQvBpndsc-wn6GjsdUyQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA8yJvK4jUc7IwEOyoM9gdUGNGZD6v04C5xchqzEVf1pzlGVZSRr5awFvHbgHPPTE0oJT-Nn5gkZWXL3mHUJV_c3DW4_ItxYpopzVvIxvl9avEa8CfF3K4LNxKj589iKBnunCFgXfYquL2WaBPo4LVnIjjagtlxZ6RKFt7PIBGIQTr7iG915QafB-gNKkNKQOuwTPij2-JAH5PZ-Afs_MTbAeHGXhMx6XF4pNlX6BCDD_4ZOgrbIn4yS1cvfbxrQIg9GJxYt6CLsQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCA7JYcqqvTCjOREd_DkT1GyljeM6Sptfa2xIxGVRD9v8rydimuz4l9co1J7caI1S5TY1f-9v7YxYuc-MpNkOdNgScE7Jw6T_XlCq7jW08GJFzGng-Z7IzoxX2a0j9pxp7dCtztfCj41sxf5hvVH-u6-rEhg3TcfSg6X9YYEeAzE3AbE53DAnGAiJGdOVKP60QV6KO37WXNUr4N-NqsNzm0F1MpgOLlkeMwU8kyPr4vVreWz75kaPY-dKbRRTgh2KMnLnRYS_NjNQ',
    ],
    extraMembers: 1,
    actionLabel: '상세 보기',
  },
  {
    id: 2,
    status: 'completed',
    statusLabel: '완료',
    name: 'FDS 고도화 프로젝트',
    progress: 100,
    stage: '완료됨',
    period: '2023.07.01 ~ 2023.12.31',
    docCount: 8,
    pendingCount: 0,
    members: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFj0h02L4tRKE2RTDcGoIPZJ8IKtNPsjkNuZ_dPcSBbpHjhBdJ1LxBd4T2She0j1bYi6ddSLtTc7t0XtLYCrsOja5QVyWwBVo1WVbJ8N1N6zqV-hW9c2QGJyI610QDD4GWHU7uvoIRvSRcdo0uAbPdzwcxV0TntOHZgHRX5kozY0QuvagARnY9JHLR8a05IM973GjUFiHmuCVkVPUOXgAuXZdKVkxCRYE_SNDp58ScQ72tNtz3NA-TTBTL-4FXd83ZDzvVd3NrYQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBevR8tBPWxagCcuL_sjYCAwt61dipdapbETjb-GxZiMZf8A_SCo1CMTsf4GGxphMM4U7ZxLade2LdVoLOq1e_Ny9DtoPJqhaoont7bfm07prNgUmFSOMMyBMSWLVzAOmn9pIyR6yxxUh2X3LY2f9spRNTZDET9CnJ1kmnbqOMzzSNG5C_nyhHnv9WTZY-pPz6fauQISQjTBqTJysTVlb3cuwRjF_bZsId7_RhdbC6NcpyraurBhA4RaxYQrMjfMx9rtfct8J1Hig',
    ],
    extraMembers: 0,
    actionLabel: '히스토리',
  },
  {
    id: 3,
    status: 'completed',
    statusLabel: '완료',
    name: '결제 API v3 마이그레이션',
    progress: 100,
    stage: '완료됨',
    period: '2022.06.10 ~ 2023.03.15',
    docCount: 6,
    pendingCount: 0,
    members: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCnK2rHtFxKSLL65nwmrCXML7boh7Cg6E84gKpgXhxBvIahrZPmRYsjqa2KBRQZJ4tcgfzrbHBNIka7Ih-jejXKiBozQbFLw6P-GD4RiIhqy5wYSLgy-KyWG9P8Nft1JKU60ETdxRCFjyX43dGAXR7QoHpat5P42NFSVuJYbFln9m1rLnu2MUqkEFuBUSLOt4sgadvXJMr9x6OvxpbuSaFTiZ-rXo1rjYPgAp8OHCt1C6gTtL5Rop7bIfLZOd9_7QbXQSCKgGjEpg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQSM_WUD16BaSrszjR-hzUseNmsyIPnWsi9QfKDsrn71iM1RtZ9yPjOo80GM85sUywjWRu6_12AwKJL1_IByrPxQp_3PWc1KwuwB9LCVjH_zhGgFv7W6cTpEivgGnTVJ5K2cW_56DUBQbKnQYrWkWNGY-jT2XvVFRSpaemjWKlS00NlrnevtOPQ31iWxfm-V5pMudTZ7LciGXs_zg5S43bHXCGQQR_NsegjXpgFzV3amtchl39ebLyVO09DrEs8_ixuQjDuZxEUw',
    ],
    extraMembers: 2,
    actionLabel: '히스토리',
  },
]

const METRICS = [
  { icon: 'account_tree', colorClass: 'text-primary bg-primary/5', label: 'Total Projects', value: 3, unit: '전체' },
  { icon: 'pending_actions', colorClass: 'text-blue-500 bg-blue-50', label: 'Active', value: 1, unit: '진행중' },
  { icon: 'description', colorClass: 'text-slate-500 bg-slate-50', label: 'Documents', value: 19, unit: '전체 문서' },
  { icon: 'verified_user', colorClass: 'text-error bg-error/5', label: 'Pending', value: 1, unit: '승인 대기', valueClass: 'text-error' },
]

const NAV_ITEMS = [
  { icon: 'assignment', label: 'Projects', active: true, filled: true },
  { icon: 'description', label: 'My Documents', active: false },
]

const CURRENT_USER = {
  name: '박책임',
  role: 'L3 · 관리자',
  initial: '박',
}


const FILTER_OPTIONS = ['전체', '진행중', '완료']

// ─── 프로젝트 상세 화면 ──────────────────────────────────────────────────────
const DOCS = [
  {
    id: 1,
    icon: 'picture_as_pdf', iconBg: 'bg-red-50',    iconColor: 'text-red-600',
    name: '프로젝트_설계_명세서_v1.4.pdf',    size: '2.4 MB', author: '홍길동 수석',
    level: 'L3', levelClass: 'bg-primary text-white',
    status: 'Completed', statusClass: 'bg-tertiary-container text-on-tertiary-container',
    updatedAt: '2023.10.24 14:20',
  },
  {
    id: 2,
    icon: 'description',    iconBg: 'bg-blue-50',   iconColor: 'text-blue-600',
    name: 'API_연동_가이드라인.docx',           size: '1.8 MB', author: '이나래 책임',
    level: 'L2', levelClass: 'bg-primary-container text-on-primary-container',
    status: 'In Review', statusClass: 'bg-secondary-container text-on-secondary-container',
    updatedAt: '2023.10.23 09:15',
  },
  {
    id: 3,
    icon: 'table_chart',    iconBg: 'bg-slate-100', iconColor: 'text-slate-600',
    name: '보안_체크리스트_최종.xlsx',          size: '520 KB', author: '김철수 선임',
    level: 'L1', levelClass: 'bg-slate-200 text-slate-600',
    status: 'Completed', statusClass: 'bg-tertiary-container text-on-tertiary-container',
    updatedAt: '2023.10.22 17:45',
  },
  {
    id: 4,
    icon: 'picture_as_pdf', iconBg: 'bg-red-50',    iconColor: 'text-red-600',
    name: '데이터_개인정보_취급방침.pdf',       size: '4.2 MB', author: '박지성 수석',
    level: 'L3', levelClass: 'bg-primary text-white',
    status: 'In Review', statusClass: 'bg-secondary-container text-on-secondary-container',
    updatedAt: '2023.10.21 11:30',
  },
]

const TASKS = [
  { id: 1, title: '데이터 인프라 보안 검증', deadline: 'D-3',  deadlineClass: 'text-error',              progress: 75, dueLabel: '05.25' },
  { id: 2, title: 'UI/UX 고도화 프로토타입',  deadline: 'D-12', deadlineClass: 'text-on-surface-variant', progress: 32, dueLabel: '06.05' },
]

const POSTS = [
  { type: 'Notice',     typeClass: 'text-primary',              title: '프로젝트 통합 보안 가이드라인 배포 안내', author: '김보안 팀장',    date: '24.05.20' },
  { type: 'Discussion', typeClass: 'text-on-surface-variant/40', title: 'FDS 알고리즘 효율성 테스트 결과 공유',  author: '이혁 수석연구원', date: '24.05.18' },
  { type: 'Update',     typeClass: 'text-on-surface-variant/40', title: '6월 프로젝트 일정 변동 사항 공지',      author: '박지원 매니저',   date: '24.05.15' },
]

const TABS = ['개요', '문서함', '게시판', '작업 현황']

function ProjectDetailPage({ project, onBack, onUpload }) {
  const [activeTab, setActiveTab] = useState('개요')

  return (
    <div className="flex flex-col flex-1">
      {/* Project Header */}
      <section className="px-8 pt-8 pb-0 bg-surface border-b border-outline-variant/10">
        <div className="flex justify-between items-end mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <button onClick={onBack} className="flex items-center gap-1 text-on-surface-variant hover:text-primary text-sm font-medium transition-colors">
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                프로젝트 목록
              </button>
              <span className="text-outline-variant">/</span>
              <span className="text-sm text-on-surface-variant font-medium">{project.name}</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <span className={`px-2 py-1 text-[10px] font-bold rounded-sm uppercase tracking-wider ${
                project.status === 'active' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
              }`}>{project.statusLabel}</span>
            </div>
            <h1 className="text-4xl font-headline font-extrabold text-primary tracking-tight">{project.name}</h1>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-all border border-outline-variant/20">
              멤버 초대
            </button>
            <button
              onClick={onUpload}
              className="px-4 py-2 text-sm font-bold text-white rounded-lg shadow-md hover:opacity-90 transition-all flex items-center gap-1.5"
              style={{ background: 'linear-gradient(135deg, #031635, #1a2b4b)' }}
            >
              <span className="material-symbols-outlined text-[18px]">upload_file</span>
              문서 등록
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex gap-8">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-medium transition-all border-b-2 ${
                activeTab === tab
                  ? 'text-primary font-bold border-primary'
                  : 'text-on-surface-variant hover:text-primary border-transparent'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* ── 개요 탭 ── */}
      {activeTab === '개요' && (
        <section className="p-8 grid grid-cols-12 gap-8 flex-1 bg-background">
          {/* Left: 8 cols */}
          <div className="col-span-8 space-y-8">
            {/* 최근 업데이트 문서 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-headline font-bold text-primary">최근 업데이트 문서</h3>
                <button onClick={() => setActiveTab('문서함')} className="text-surface-tint text-sm font-semibold hover:underline">
                  전체 보기
                </button>
              </div>
              <div className="space-y-1">
                {DOCS.slice(0, 3).map((doc) => (
                  <div key={doc.id} className="group flex items-center justify-between p-4 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${doc.iconBg} ${doc.iconColor}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{doc.icon}</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-on-surface">{doc.name}</h4>
                        <div className="flex gap-2 mt-1 items-center">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${doc.levelClass}`}>{doc.level}</span>
                          <span className="text-[10px] text-on-surface-variant/60 font-medium italic">수정일: {doc.updatedAt}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className={`px-3 py-1 text-[11px] font-semibold rounded-sm ${doc.statusClass}`}>{doc.status}</span>
                      <span className="material-symbols-outlined text-on-surface-variant/30">more_vert</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 진행 중인 태스크 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-headline font-bold text-primary">진행 중인 태스크</h3>
                <span className="text-xs text-on-surface-variant bg-surface-container-low px-2 py-1 rounded">
                  {TASKS.length}개의 활성 태스크
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {TASKS.map((task) => (
                  <div key={task.id} className="p-4 border border-outline-variant/10 rounded-xl hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-sm font-bold text-on-surface">{task.title}</h4>
                      <span className={`text-[10px] font-bold ${task.deadlineClass}`}>{task.deadline}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex-1 h-1.5 bg-surface-variant rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${task.progress}%` }} />
                      </div>
                      <span className="text-[10px] font-bold text-primary">{task.progress}%</span>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">박</div>
                      <span className="text-[10px] text-on-surface-variant/60 font-semibold uppercase">마감: {task.dueLabel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 4 cols */}
          <div className="col-span-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-headline font-bold text-primary mb-6">공지사항 및 게시판</h3>
              <div className="space-y-4">
                {POSTS.map((post, i) => (
                  <div key={i}>
                    <div className="group cursor-pointer">
                      <span className={`text-[10px] font-bold tracking-widest uppercase mb-1 block ${post.typeClass}`}>{post.type}</span>
                      <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">{post.title}</h4>
                      <div className="flex justify-between items-center mt-2 text-[11px] text-on-surface-variant/60">
                        <span>{post.author}</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                    {i < POSTS.length - 1 && <div className="mt-4 border-b border-outline-variant/10" />}
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-2.5 border border-outline-variant/20 rounded-lg text-xs font-bold text-on-surface-variant hover:bg-surface-container-low transition-all">
                게시판 바로가기
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── 문서함 탭 ── */}
      {activeTab === '문서함' && (
        <section className="p-8 flex-1 bg-background">
          <div className="max-w-5xl mx-auto w-full space-y-6">
            {/* 페이지 헤더 */}
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-2xl font-extrabold text-primary tracking-tight">문서 목록</h1>
                <p className="text-on-surface-variant text-sm mt-1">총 {DOCS.length}개의 문서</p>
              </div>
              <button onClick={onUpload} className="bg-primary text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 text-sm">
                <span className="material-symbols-outlined text-[18px]">add</span>
                문서 업로드
              </button>
            </div>

            {/* 게시판 테이블 */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              {/* 헤더 행 */}
              <div className="grid grid-cols-12 px-6 py-3 bg-surface-container-low border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                <div className="col-span-1 text-center">번호</div>
                <div className="col-span-7">문서명</div>
                <div className="col-span-2 text-center">올린이</div>
                <div className="col-span-1 text-center">날짜</div>
                <div className="col-span-1 text-center">열람</div>
              </div>

              {/* 문서 행 */}
              <div className="divide-y divide-slate-100">
                {DOCS.map((doc, idx) => (
                  <div key={doc.id} className="group grid grid-cols-12 px-6 py-4 items-center hover:bg-surface-container-low transition-colors cursor-pointer">
                    {/* 번호 */}
                    <div className="col-span-1 text-center text-sm text-on-surface-variant font-medium">
                      {DOCS.length - idx}
                    </div>

                    {/* 문서명 */}
                    <div className="col-span-7 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${doc.iconBg} ${doc.iconColor}`}>
                        <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{doc.icon}</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-900 group-hover:text-primary transition-colors truncate">
                        {doc.name}
                      </span>
                    </div>

                    {/* 올린이 */}
                    <div className="col-span-2 text-center text-sm text-on-surface-variant">
                      {doc.author}
                    </div>

                    {/* 날짜 */}
                    <div className="col-span-1 text-center text-xs text-on-surface-variant whitespace-nowrap">
                      {doc.updatedAt.slice(5, 10)}
                    </div>

                    {/* 열람 버튼 */}
                    <div className="col-span-1 flex justify-center">
                      <button className="px-3 py-1 text-xs font-bold text-primary border border-primary/30 rounded-md hover:bg-primary hover:text-white transition-all">
                        열람
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

// ─── 프로젝트 목록 카드 ───────────────────────────────────────────────────────
function ProjectCard({ project, onClick }) {
  const isActive = project.status === 'active'

  return (
    <div
      onClick={onClick}
      className={`group bg-white border border-slate-200 rounded-xl p-6 transition-all cursor-pointer ${
        isActive
          ? 'hover:border-primary/30 hover:shadow-lg hover:shadow-slate-200/40'
          : 'hover:border-slate-300 hover:shadow-md opacity-90 hover:opacity-100'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        <div className="flex-1 space-y-4">
          {/* Status + Name */}
          <div className="flex items-center gap-3">
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-tight ${
                isActive ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {project.statusLabel}
            </span>
            <h3 className={`text-lg font-bold text-slate-900 ${isActive ? 'group-hover:text-primary transition-colors' : ''}`}>
              {project.name}
            </h3>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-end text-[12px] font-medium">
              <span className="text-slate-500">
                진행률{' '}
                <span className={`font-bold ml-1 ${isActive ? 'text-primary' : 'text-tertiary-container'}`}>
                  {project.progress}%
                </span>
              </span>
              <span className="text-slate-400">
                {isActive ? '현재 단계: ' : '상태: '}
                <span className="text-slate-700 font-semibold">{project.stage}</span>
              </span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${isActive ? 'bg-primary progress-bar-glow' : 'bg-slate-400'}`}
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-[13px]">
            <div className="flex items-center gap-1.5 text-slate-500">
              <span className="material-symbols-outlined text-lg opacity-70">calendar_today</span>
              <span className="font-medium">{project.period}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <span className="material-symbols-outlined text-lg opacity-70">description</span>
              <span className="font-medium">문서 {project.docCount}건</span>
            </div>
            {project.pendingCount > 0 && (
              <div className="flex items-center gap-1.5 text-error">
                <span className="material-symbols-outlined text-lg">warning</span>
                <span className="font-bold">미승인 {project.pendingCount}건</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Members + Action */}
        <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4 lg:pl-6 lg:border-l border-slate-100 min-w-[180px]">
          <div className="flex -space-x-2.5">
            {project.members.map((src, i) => (
              <img key={i} className="w-8 h-8 rounded-full ring-2 ring-white object-cover" src={src} alt="member" />
            ))}
            {project.extraMembers > 0 && (
              <div className="w-8 h-8 rounded-full bg-slate-100 ring-2 ring-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                +{project.extraMembers}
              </div>
            )}
          </div>
          <button
            className={`flex items-center gap-1 text-[13px] font-bold ${
              isActive ? 'text-primary group-hover:underline' : 'text-slate-500 group-hover:text-primary'
            }`}
          >
            {project.actionLabel}
            <span className="material-symbols-outlined text-lg">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('list') // 'list' | 'create' | 'detail'
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('전체')

  const filtered = PROJECTS.filter((p) => {
    if (activeFilter === '전체') return true
    if (activeFilter === '진행중') return p.status === 'active'
    if (activeFilter === '완료') return p.status === 'completed'
    return true
  })

  return (
    <div className="bg-[#F8FAFC] text-on-surface min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col h-full fixed left-0 top-0 py-8 px-5 space-y-2 bg-white border-r border-slate-200 w-64 z-40">
        {/* Logo */}
        <div className="px-2 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg primary-gradient flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-xl">security</span>
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 leading-tight">PayCore</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Architect's Vault</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = item.label === 'Projects' ? (page === 'list' || page === 'create') : item.active
            return (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-slate-100 text-primary font-bold'
                    : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[22px]"
                  style={isActive && item.filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span className="text-[14px] font-body">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* User Profile (Discord/Slack style) */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors group">
            <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">
              {CURRENT_USER.initial}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 leading-none truncate">{CURRENT_USER.name}</p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">{CURRENT_USER.role}</p>
            </div>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-200 transition-colors text-slate-400 opacity-0 group-hover:opacity-100">
              <span className="material-symbols-outlined text-[18px]">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className={`flex-1 md:ml-64 flex flex-col ${page === 'analyze' ? 'h-screen overflow-hidden' : 'min-h-screen overflow-y-auto'}`}>
        {/* Top Nav */}
        <header className="flex justify-between items-center w-full px-8 py-4 sticky top-0 z-50 glass-effect border-b border-slate-200/50">
          <div className="flex items-center gap-8 flex-1">
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input
                className="w-full bg-slate-100 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-slate-400"
                placeholder="프로젝트, 문서 또는 팀원 검색..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors relative">
              <span className="material-symbols-outlined text-slate-500">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        {page === 'create' && <ProjectCreatePage onCancel={() => setPage('list')} />}
        {page === 'detail' && <ProjectDetailPage project={selectedProject} onBack={() => setPage('list')} onUpload={() => setPage('analyze')} />}
        {page === 'analyze' && <DocumentAnalyzePage onBack={() => setPage('detail')} />}

        {/* Dashboard Content */}
        {page === 'list' && <div className="p-8 max-w-7xl mx-auto w-full space-y-10">
          {/* Metrics */}
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className={`material-symbols-outlined p-2 rounded-lg ${m.colorClass}`}>{m.icon}</span>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{m.label}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className={`text-2xl font-bold ${m.valueClass || 'text-slate-900'}`}>{m.value}</span>
                  <span className="text-[13px] font-medium text-slate-500">{m.unit}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Project List */}
          <section className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <div>
                <h2 className="text-xl font-bold text-slate-900">프로젝트 목록</h2>
                <p className="text-slate-500 text-sm mt-0.5">보안 아키텍처 및 연동 프로젝트 실시간 현황</p>
              </div>
              <div className="flex items-center gap-3">
                {/* Filter tabs */}
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  {FILTER_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setActiveFilter(opt)}
                      className={`p-1.5 px-3 rounded-md text-xs font-bold transition-all ${
                        activeFilter === opt
                          ? 'bg-white shadow-sm text-primary'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setPage('create')}
                  className="bg-primary text-white px-4 py-2 rounded-lg font-bold text-[13px] flex items-center gap-1.5 hover:shadow-md transition-all"
                >
                  <span className="material-symbols-outlined text-lg">add</span>
                  프로젝트 생성
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className="space-y-3">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => { setSelectedProject(project); setPage('detail') }}
                />
              ))}
            </div>
          </section>
        </div>}

        {/* Footer */}
        <footer className="flex justify-between items-center px-8 py-6 w-full mt-auto bg-white border-t border-slate-200">
          <p className="text-slate-400 text-[11px] font-label">© 2024 PayCore Architect's Vault. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="text-slate-400 hover:text-primary transition-all text-[11px] font-label" href="#">Privacy Policy</a>
            <a className="text-slate-400 hover:text-primary transition-all text-[11px] font-label" href="#">Security Standards</a>
            <a className="text-slate-400 hover:text-primary transition-all text-[11px] font-label" href="#">Support</a>
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white flex justify-around items-center py-3 border-t border-slate-200 z-50">
        {[
          { icon: 'assignment', label: '프로젝트', active: true },
          { icon: 'description', label: '내 문서', active: false },
        ].map((item) => (
          <a key={item.label} href="#" className={`flex flex-col items-center ${item.active ? 'text-primary' : 'text-slate-400'}`}>
            <span
              className="material-symbols-outlined"
              style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            <span className={`text-[10px] mt-1 ${item.active ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
