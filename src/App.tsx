import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Menu, X } from 'lucide-react';
import heroStudioImg from './assets/images/hero_gemini_studio_1796023341771.jpg';
import workspaceZoomImg from './assets/images/workspace_scroll_zoom_1796023881037.jpg';

interface FeatureItem {
  id: string;
  number: string;
  label: string;
  title: string;
  summary: string;
  modalTitle: string;
  modalBody: string;
  inputContext: string;
  outputOutcome: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'multimodal',
    number: '01',
    label: '멀티모달 이해',
    title: '문서·이미지·코드 동시 처리',
    summary:
      '텍스트만 읽는 모델을 넘어, PDF 문서와 화면 캡처, 소스 코드를 한 번에 이해하고 추론합니다.',
    modalTitle: '멀티모달 이해',
    modalBody:
      '강의 PDF 자료(85페이지)와 HTML 소스 코드를 동시에 올려두면 맥락을 연결해 오류 원인과 수정 코드를 바로 제안합니다.',
    inputContext: 'PDF 강의안 · 화면 캡처 · 소스 코드',
    outputOutcome: '문맥 기반 원인 진단 및 수정안 생성',
  },
  {
    id: 'vibe-coding',
    number: '02',
    label: 'Google AI Studio 연동',
    title: '빠른 프로토타이핑과 디버깅',
    summary:
      '자연어 지시만으로 반응형 웹페이지를 구축하고, 콘솔 오류 메시지를 분석해 정확한 수정안을 제시합니다.',
    modalTitle: 'Google AI Studio 연동',
    modalBody:
      '프롬프트로 웹페이지 뼈대를 세운 뒤, 360px 모바일 화면 점검과 배포 설정까지 대화형으로 빠르게 고도화할 수 있습니다.',
    inputContext: '자연어 요구사항 · 콘솔 오류 로그',
    outputOutcome: '반응형 레이아웃 및 실행 코드 구현',
  },
  {
    id: 'context',
    number: '03',
    label: '작업 맥락 유지',
    title: '긴 맥락을 기억하는 협업자',
    summary:
      '방대한 자료를 한 번에 입력해도 앞뒤 맥락을 놓치지 않고 핵심 요약과 실행 계획을 정리해 줍니다.',
    modalTitle: '작업 맥락 유지',
    modalBody:
      '긴 설계 문서나 여러 단계의 프로젝트 기획안을 처음부터 끝까지 기억하며 일관된 결과물을 만들어냅니다.',
    inputContext: '장문 설계 문서 · 다단계 기획안',
    outputOutcome: '일관된 구조의 핵심 요약 및 실행 계획',
  },
];

const CREDITS = [
  {
    label: '내가 한 일',
    value: '서비스 기획, 화면 구성(IA), 문구 작성, 모바일·PC 반응형 확인 및 배포',
  },
  {
    label: 'AI가 한 일',
    value: '레이아웃 초안 생성, UI 컴포넌트 및 인터랙션 코드 작성 보조',
  },
  {
    label: 'AI 생성 이미지/영상',
    value: "히어로 영역 스튜디오 이미지, '작업 공간 속 Gemini' 스크롤 확대 이미지 — 생성형 AI 도구로 제작 표시",
  },
  {
    label: '외부 출처',
    value:
      'Pretendard · Plus Jakarta Sans (SIL Open Font License), Lucide Icons (ISC License), Google Maps 지도 퍼가기 (iframe)',
  },
];

const HERO_IMAGE_SRC = heroStudioImg;
const ZOOM_IMAGE_SRC = workspaceZoomImg;
const GOOGLE_MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.352630519465!2d127.03406631530968!3d37.49960397981048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca15857ce38dd%3A0xac87641577138f5d!2z6rWs6riA7L2U66as7JWE!5e0!3m2!1sko!2skr!4v1700000000000!5m2!1sko!2skr';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);
  const [zoomImageError, setZoomImageError] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const zoomStageRef = useRef<HTMLDivElement | null>(null);
  const zoomPhotoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const stage = zoomStageRef.current;
    const photo = zoomPhotoRef.current;
    if (!stage || !photo) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let ticking = false;
    let rafId = 0;

    const updateScrollZoom = () => {
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const totalTravel = vh + rect.height;
      const rawProgress = (vh - rect.top) / totalTravel;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const scaleValue = 1 + progress * 0.24;
      photo.style.transform = `scale(${scaleValue.toFixed(3)})`;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(updateScrollZoom);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollZoom();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [zoomImageError]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (selectedFeature) {
          setSelectedFeature(null);
        } else if (menuOpen) {
          setMenuOpen(false);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedFeature, menuOpen]);

  useEffect(() => {
    if (selectedFeature) {
      closeBtnRef.current?.focus();
    }
  }, [selectedFeature]);

  return (
    <div className="min-h-screen bg-white text-[#191f28] flex flex-col">
      {/* 상단 네비게이션 바 */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/95 backdrop-blur-sm border-b border-[#e5e8eb]">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-xl font-bold tracking-tight text-[#191f28] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded"
          >
            Google <span className="text-[#1a73e8]">Gemini</span>
          </a>

          <nav
            aria-label="주 메뉴"
            className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#4e5968]"
          >
            <a
              href="#features"
              className="whitespace-nowrap shrink-0 hover:text-[#1a73e8] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded px-1 py-1"
            >
              핵심 특징
            </a>
            <a
              href="#scroll-zoom"
              className="whitespace-nowrap shrink-0 hover:text-[#1a73e8] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded px-1 py-1"
            >
              작업 공간
            </a>
            <a
              href="#location"
              className="whitespace-nowrap shrink-0 hover:text-[#1a73e8] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded px-1 py-1"
            >
              체험 공간
            </a>
            <a
              href="#credits"
              className="whitespace-nowrap shrink-0 hover:text-[#1a73e8] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded px-1 py-1"
            >
              Credits
            </a>
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#features"
              className="inline-flex items-center justify-center h-10 px-4 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1a73e8]"
            >
              기능 살펴보기
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#191f28] hover:bg-[#f8f9fa] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8]"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* 모바일 드롭다운 메뉴 */}
        {menuOpen && (
          <nav
            aria-label="모바일 메뉴"
            className="md:hidden bg-white border-b border-[#e5e8eb] px-5 py-4 flex flex-col gap-1"
          >
            <a
              href="#features"
              onClick={() => setMenuOpen(false)}
              className="h-11 flex items-center text-[15px] font-medium text-[#191f28] hover:text-[#1a73e8] px-2 rounded-lg"
            >
              핵심 특징
            </a>
            <a
              href="#scroll-zoom"
              onClick={() => setMenuOpen(false)}
              className="h-11 flex items-center text-[15px] font-medium text-[#191f28] hover:text-[#1a73e8] px-2 rounded-lg"
            >
              작업 공간
            </a>
            <a
              href="#location"
              onClick={() => setMenuOpen(false)}
              className="h-11 flex items-center text-[15px] font-medium text-[#191f28] hover:text-[#1a73e8] px-2 rounded-lg"
            >
              체험 공간
            </a>
            <a
              href="#credits"
              onClick={() => setMenuOpen(false)}
              className="h-11 flex items-center text-[15px] font-medium text-[#191f28] hover:text-[#1a73e8] px-2 rounded-lg"
            >
              Credits
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 pt-16">
        {/* 히어로 섹션 */}
        <section className="bg-[#f8f9fa] border-b border-[#e5e8eb]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div
                  className="inline-flex items-center justify-center w-16 h-16 mb-4"
                  aria-label="움직이는 Gemini 로고"
                >
                  <svg
                    className="gemini-star"
                    viewBox="0 0 100 100"
                    width="64"
                    height="64"
                    role="img"
                    aria-label="Gemini 별 로고"
                  >
                    <defs>
                      <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4285F4" />
                        <stop offset="50%" stopColor="#9B72CB" />
                        <stop offset="100%" stopColor="#D96570" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#geminiGrad)"
                      d="M50 4 C54 34, 66 46, 96 50 C66 54, 54 66, 50 96 C46 66, 34 54, 4 50 C34 46, 46 34, 50 4 Z"
                    />
                  </svg>
                </div>

                <p className="text-sm font-semibold text-[#1a73e8] tracking-tight mb-4">
                  <span>멀티모달 AI 협업 도구</span>
                  <span aria-hidden="true" className="mx-2 text-[#8b95a1]">
                    ·
                  </span>
                  <span className="text-[#4e5968]">AI 아트코딩과 윤리</span>
                </p>

                <h1 className="text-[clamp(2.125rem,3.6vw,3.125rem)] font-bold tracking-[-0.025em] leading-[1.22] text-[#191f28] mb-5">
                  텍스트부터 코드까지 한 번에,{' '}
                  <span className="text-[#1a73e8]">Google Gemini</span>
                </h1>

                <p className="text-base sm:text-lg text-[#4e5968] leading-[1.7] max-w-xl mb-8">
                  문서 요약, C·Python 코드 디버깅, 이미지 분석까지 하나의 대화창에서 처리하는 구글의 멀티모달 인공지능입니다.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#features"
                    className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-semibold text-base rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1a73e8]"
                  >
                    <span>핵심 기능 살펴보기</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#credits"
                    className="inline-flex items-center justify-center h-12 px-5 text-[#4e5968] hover:text-[#191f28] font-medium text-base whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded-lg"
                  >
                    제작 과정 보기
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 min-h-[240px] sm:min-h-[320px] rounded-xl overflow-hidden border border-[#e5e8eb] bg-white">
                  {heroImageError ? (
                    <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#f8f9fa] to-[#e8f0fe] text-center">
                      <p className="text-sm font-semibold text-[#1a73e8] mb-2">
                        Google Gemini Workspace
                      </p>
                      <p className="text-base font-medium text-[#191f28]">
                        문서·이미지·코드를 연결하는 멀티모달 작업 환경
                      </p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE_SRC}
                      alt="코드와 다이어그램이 띄워진 노트북과 설계 노트가 놓인 모던 스튜디오 작업 공간"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageError(true)}
                      className="w-full h-full object-cover block"
                    />
                  )}
                </div>
                <p className="mt-2 text-right text-xs text-[#4e5968]">
                  AI 생성 이미지 · 실제 화면과 다를 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 핵심 특징 섹션 */}
        <section id="features" className="scroll-mt-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-[1.75rem] sm:text-[2rem] font-bold tracking-tight text-[#191f28] mb-3">
                왜 Gemini인가요?
              </h2>
              <p className="text-[#4e5968] text-base">
                카드를 누르면 실제 활용 예시를 자세히 볼 수 있습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feature) => (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setSelectedFeature(feature)}
                  className="group text-left bg-white p-7 sm:p-8 rounded-xl border border-[#e5e8eb] hover:border-[#1a73e8] transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1a73e8] tabular-nums mb-3">
                      {feature.number}. {feature.label}
                    </p>
                    <h3 className="text-xl font-bold text-[#191f28] mb-3 leading-snug">
                      {feature.title}
                    </h3>
                    <p className="text-[#4e5968] text-[15px] leading-relaxed mb-6">
                      {feature.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a73e8] group-hover:gap-2.5 transition-all duration-150">
                    <span>활용 예시 보기</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 핵심 기능 아래 스크롤 확대 섹션 */}
        <section id="scroll-zoom" className="scroll-mt-16 border-t border-[#e5e8eb]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-[2rem] font-bold tracking-tight text-[#191f28] mb-3">
                작업 공간 속 Gemini
              </h2>
              <p className="text-[#4e5968] text-base">
                스크롤을 내릴수록 노트북 화면 쪽으로 부드럽게 초점이 맞춰집니다.
              </p>
            </div>

            <div
              ref={zoomStageRef}
              id="zoomStage"
              className="w-full max-w-[960px] mx-auto rounded-[14px] overflow-hidden border border-[#e5e8eb] bg-[#f8f9fa]"
            >
              {zoomImageError ? (
                <div className="w-full aspect-video flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#f8f9fa] to-[#e8f0fe] text-center">
                  <p className="text-sm font-semibold text-[#1a73e8] mb-2">
                    작업 공간 속 Gemini
                  </p>
                  <p className="text-base font-medium text-[#191f28]">
                    노트북 화면이 있는 작업 공간 사진
                  </p>
                </div>
              ) : (
                <img
                  ref={zoomPhotoRef}
                  id="zoomPhoto"
                  src={ZOOM_IMAGE_SRC}
                  alt="노트북 화면이 있는 작업 공간 사진"
                  width={1280}
                  height={720}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setZoomImageError(true)}
                  className="zoom-photo block w-full h-auto"
                />
              )}
            </div>
            <p className="mt-2.5 text-center text-sm text-[#4e5968]">
              AI 생성 이미지 · 실제 화면과 다를 수 있습니다.
            </p>
          </div>
        </section>

        {/* 체험 공간 안내 섹션 (구글 지도 API 임베드) */}
        <section
          id="location"
          className="scroll-mt-16 bg-[#f8f9fa] border-y border-[#e5e8eb]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-[1.75rem] sm:text-[2rem] font-bold tracking-tight text-[#191f28] mb-3">
                체험 공간 안내
              </h2>
              <p className="text-[#4e5968] text-base">
                Google AI Studio 및 개발자 세미나가 열리는 오프라인 거점 예시입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 rounded-xl overflow-hidden border border-[#e5e8eb] bg-white">
                <iframe
                  src={GOOGLE_MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Korea 위치 지도"
                  className="block w-full h-[320px] sm:h-[380px] border-0"
                />
              </div>

              <div className="lg:col-span-4 bg-white rounded-xl border border-[#e5e8eb] p-7 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a73e8] mb-3">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>오프라인 거점 안내</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#191f28] mb-2">
                    Google Korea (강남파이낸스센터)
                  </h3>
                  <p className="text-sm text-[#4e5968] leading-relaxed mb-6">
                    서울특별시 강남구 테헤란로 152
                    <br />
                    지하철 2호선 역삼역 2번 출구 도보 연결
                  </p>
                </div>

                <div className="pt-5 border-t border-[#e5e8eb] flex flex-col gap-3">
                  <div className="text-xs text-[#4e5968]">
                    연결 방식 <span aria-hidden="true">·</span> Google Maps 지도 퍼가기 (iframe)
                  </div>
                  <a
                    href="https://maps.google.com/?q=강남파이낸스센터"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a73e8] hover:text-[#1557b0] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] rounded"
                  >
                    <span>Google 지도에서 크게 보기</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Credits 섹션 */}
        <section id="credits" aria-label="Credits" className="scroll-mt-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="text-center mb-10">
              <h2 className="text-[1.75rem] sm:text-[2rem] font-bold tracking-tight text-[#191f28] mb-3">
                Credits
              </h2>
              <p className="text-[#4e5968] text-base">
                저작권법 및 AI 기본법 투명성 가이드에 따라 제작 과정과 출처를 밝힙니다.
              </p>
            </div>

            <div className="border border-[#e5e8eb] rounded-xl overflow-hidden bg-white">
              <ul className="divide-y divide-[#e5e8eb] text-[15px]">
                {CREDITS.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-stretch"
                  >
                    <strong className="sm:w-52 shrink-0 bg-[#f8f9fa] sm:border-r sm:border-[#e5e8eb] px-5 sm:px-6 py-3 sm:py-4 font-semibold text-[#191f28]">
                      {item.label}:
                    </strong>
                    <span className="px-5 sm:px-6 py-3.5 sm:py-4 text-[#4e5968] leading-relaxed">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="bg-[#191f28] text-[#8b95a1] py-10 px-5 text-center text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            <strong className="text-white font-semibold">Google Gemini 소개 페이지</strong>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>AI 아트코딩과 윤리 제12강 실습</span>
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-white transition-colors duration-150">
              핵심 특징
            </a>
            <a href="#scroll-zoom" className="hover:text-white transition-colors duration-150">
              작업 공간
            </a>
            <a href="#location" className="hover:text-white transition-colors duration-150">
              체험 공간
            </a>
            <a href="#credits" className="hover:text-white transition-colors duration-150">
              Credits
            </a>
          </div>
        </div>
      </footer>

      {/* 상세 보기 모달 */}
      {selectedFeature && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedFeature(null)}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="bg-white max-w-lg w-full rounded-xl p-6 sm:p-8 relative border border-[#e5e8eb]"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setSelectedFeature(null)}
              aria-label="닫기"
              className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#4e5968] hover:text-[#191f28] hover:bg-[#f8f9fa] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-sm font-semibold text-[#1a73e8] tabular-nums mb-2">
              {selectedFeature.number}. {selectedFeature.label}
            </p>
            <h3
              id="modal-title"
              className="text-[1.4rem] font-bold text-[#191f28] mb-4 pr-8"
            >
              {selectedFeature.modalTitle}
            </h3>
            <p className="text-[#4e5968] text-base leading-relaxed mb-6">
              {selectedFeature.modalBody}
            </p>

            <div className="pt-4 border-t border-[#e5e8eb] space-y-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <span className="font-semibold text-[#191f28] shrink-0">주요 입력</span>
                <span className="text-[#4e5968]">{selectedFeature.inputContext}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-3">
                <span className="font-semibold text-[#191f28] shrink-0">기대 결과</span>
                <span className="text-[#4e5968]">{selectedFeature.outputOutcome}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="h-10 px-5 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1a73e8] cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
