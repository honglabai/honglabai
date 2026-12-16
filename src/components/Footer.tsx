import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-14">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-zinc-100">
          {/* Brand & Business Identity */}
          <div className="md:col-span-1 space-y-3">
            <div className="font-robot text-2xl font-black tracking-wide text-zinc-950">
              HongLab<span className="text-zinc-500">AI</span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              AI 소프트웨어 엔지니어링, 실무 자동화 파이프라인 및 디지털 제품 스튜디오
            </p>
            <address className="space-y-1 text-xs text-zinc-600 not-italic pt-1">
              <p>상호: 홍랩에이아이 (HonglabAI)</p>
              <p>대표자: 홍은선 · 사업자등록번호: 571-22-02410</p>
              <p>
                공식 이메일:{" "}
                <a
                  href="mailto:honglabai@gmail.com"
                  className="font-medium text-zinc-900 underline decoration-accent-strong hover:text-zinc-950"
                >
                  honglabai@gmail.com
                </a>
              </p>
            </address>
          </div>

          {/* Nav Column 1: 주요 서비스 */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wider">
              주요 서비스
            </h3>
            <ul className="space-y-2 text-xs text-zinc-600">
              <li>
                <Link href="/apps" className="hover:text-zinc-950 transition-colors">
                  앱 포트폴리오
                </Link>
              </li>
              <li>
                <Link href="/dev-log" className="hover:text-zinc-950 transition-colors">
                  앱 개발 과정 게시판
                </Link>
              </li>
              <li>
                <Link href="/ai-board" className="hover:text-zinc-950 transition-colors">
                  AI 활용 트리 게시판
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-zinc-950 transition-colors">
                  엔지니어링 &amp; 컨설팅
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Column 2: 회사 및 지원 */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wider">
              회사 및 지원
            </h3>
            <ul className="space-y-2 text-xs text-zinc-600">
              <li>
                <Link href="/brand-story" className="hover:text-zinc-950 transition-colors font-medium text-zinc-800">
                  브랜드 스토리
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-zinc-950 transition-colors">
                  회사 소개 &amp; 거버넌스
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-zinc-950 transition-colors">
                  프로젝트 및 기술 문의
                </Link>
              </li>
              <li>
                <span className="text-zinc-600">문의 회신: 영업일 기준 24시간 내</span>
              </li>
            </ul>
          </div>

          {/* Nav Column 3: 정책 및 광고 고지 */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wider">
              정책 및 광고 고지
            </h3>
            <ul className="space-y-2 text-xs text-zinc-600">
              <li>
                <Link href="/privacy" className="font-semibold text-zinc-800 hover:text-zinc-950 transition-colors">
                  개인정보 처리방침
                </Link>
              </li>
              <li>
                <Link href="/privacy#cookies" className="text-lime-800 font-semibold hover:underline transition-colors">
                  광고 및 쿠키 정책 (구글 애드센스 고지)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-zinc-950 transition-colors">
                  이용약관
                </Link>
              </li>
              <li>
                <a href="/ads.txt" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-950 transition-colors">
                  공식 ads.txt 인증
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Admin link */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-600 gap-3">
          <p>© {new Date().getFullYear()} HongLabAI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-zinc-600">Google AdSense Partner Compliant</span>
            <Link
              href="/admin/login"
              aria-label="관리자 로그인"
              className="text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              관리자
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
