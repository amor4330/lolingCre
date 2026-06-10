import { motion } from 'motion/react';
import aboutImg from '../data/about.jpg';
import {
  MapPin,
  PawPrint,
  BookOpen,
  Thermometer,
  Droplets,
  UtensilsCrossed,
  CheckCircle2,
  Heart,
} from 'lucide-react';

export const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <section className="bg-surface-container-low rounded-[40px] p-8 md:p-16 mb-20 flex flex-col lg:flex-row items-center gap-12 border border-surface-container-high overflow-hidden shadow-sm">
        <div className="flex-1 space-y-6">
          <span className="bg-secondary-container text-on-secondary-container px-6 py-2 rounded-full text-xs font-bold tracking-widest inline-block shadow-sm">소개</span>
          <h3 className="text-4xl md:text-4xl font-display font-extrabold text-primary tracking-tighter leading-[1.1]">크레스티드 게코<br/>넌 누구니? 🤔</h3>
          <p className="text-lg text-on-surface-variant leading-relaxed font-sans font-light">
            크레스티드 게코는 동그란 눈과 살짝 웃는 듯한 얼굴이 매력적인 귀여운 도마뱀붙이예요.<br/>
            눈 위에는 속눈썹처럼 보이는 작은 돌기가 있어 한층 더 사랑스러운 인상을 주고, 앙증맞은 발로 유리와 나무를 척척 타고 오르는 모습은 보는 사람까지 미소 짓게 만듭니다.<br/>
            낮에는 조용히 쉬다가 밤이 되면 살금살금 탐험을 시작하는 야행성 친구예요. 과일 향이 나는 전용 사료를 오물오물 먹는 모습도 정말 귀엽답니다.<br/>
            색깔과 무늬도 다양해서 보는 재미가 가득하고, 비교적 키우기 쉬운 편이라 반려 파충류를 처음 만나는 분들에게도 많은 사랑을 받고 있어요.
          </p>
          <div className="flex gap-4 pt-6">
            <a
              href="https://namu.wiki/w/%EB%B3%8F%EB%8F%84%EB%A7%88%EB%B1%80%EB%B6%99%EC%9D%B4"
              className="bg-primary text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:opacity-90 transition-all flex items-center gap-3 active:scale-95"
            >
              <BookOpen size={20} />
              자세히 알아보기
            </a>
          </div>
        </div>
        <div className="flex-1 relative group">
          <div className="absolute inset-0 bg-secondary-container/30 rounded-full blur-[100px] animate-pulse"></div>
          <img
            src={aboutImg}
            alt="Gecko"
            className="relative z-10 w-full h-auto rounded-[32px] shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-700"
          />
          <div className="absolute top-6 -right-6 p-5 bg-white rounded-3xl shadow-2xl z-20 border border-surface-container-high hidden md:block animate-bounce">
            <Heart size={32} className="text-tertiary-container fill-tertiary-container" />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        <div className="bg-surface-container-low p-10 rounded-[32px] border border-surface-container-high flex flex-col items-center text-center bento-card">
          <div className="w-20 h-20 bg-primary-container/10 rounded-3xl flex items-center justify-center mb-8">
            <MapPin size={40} className="text-primary" />
          </div>
          <h3 className="text-2xl font-display font-bold text-primary mb-6">기본 사육 정보</h3>
          <p className="text-on-surface-variant font-sans mb-10 leading-relaxed font-light">
              크레스티드 게코는 나무 위 생활에 적응한 반수목성 도마뱀붙이로, 위아래로 오르내릴 수 있는 세로형 사육장을 선호합니다.  
              나뭇가지, 코르크, 덩굴, 인조식물 등을 배치해 오를 수 있는 구조와 숨을 수 있는 공간을 함께 만들어주면 안정감을 느끼기 좋습니다.
              습도는 일반적으로 60~80% 정도를 목표로 관리하되, 사육장이 계속 젖어 있지 않도록 환기와 건조되는 시간을 함께 유지하는 것이 중요합니다.
          </p>
          <div className="pt-6 border-t border-outline-variant w-full mt-auto">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">수직 공간 필요 • 습도 60-80%</span>
          </div>
        </div>

        <div className="bg-tertiary-fixed p-10 rounded-[32px] border border-surface-container-high flex flex-col items-center text-center bento-card">
          <div className="w-20 h-20 bg-tertiary-container/10 rounded-3xl flex items-center justify-center mb-8">
            <UtensilsCrossed size={40} className="text-tertiary" />
          </div>
          <h3 className="text-2xl font-display font-bold text-tertiary mb-6">먹이와 식단</h3>
          <p className="text-on-tertiary-fixed-variant font-sans mb-10 leading-relaxed font-light">
            크레스티드게코는 주로 전용 슈퍼푸드나 과일 베이스 사료를 급여합니다. 성장기 개체는 영양 공급이 중요하므로 적절한 급여 주기를 지켜주는 것이 좋습니다.
          </p>
          <div className="pt-6 border-t border-tertiary-fixed-dim w-full mt-auto">
            <span className="text-xs font-bold text-tertiary uppercase tracking-widest">슈퍼푸드 주식 • 주 3-4회 급여</span>
          </div>
        </div>

        <div className="bg-secondary-container p-10 rounded-[32px] border border-surface-container-high flex flex-col items-center text-center bento-card">
          <div className="w-20 h-20 bg-on-secondary-container/10 rounded-3xl flex items-center justify-center mb-8">
            <CheckCircle2 size={40} className="text-on-secondary-container" />
          </div>
          <h3 className="text-2xl font-display font-bold text-on-secondary-container mb-6">입문자 체크리스트</h3>
          <p className="text-on-secondary-fixed-variant font-sans mb-10 leading-relaxed font-light">
            사육장, 은신처, 구조물, 먹이 그릇, 온습도계, 전용 사료, 분무기, 바닥재가 필요합니다. 입양 전 건강 상태를 꼭 확인하세요.
          </p>
          <div className="pt-6 border-t border-secondary-fixed-dim w-full mt-auto">
            <div className="flex flex-wrap justify-center gap-2">
              <span className="bg-white/60 px-3 py-1 rounded-lg text-xs font-bold">#사육장</span>
              <span className="bg-white/60 px-3 py-1 rounded-lg text-xs font-bold">#온습도계</span>
              <span className="bg-white/60 px-3 py-1 rounded-lg text-xs font-bold">#분무기</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary-fixed via-[#d8cff0] to-secondary-container text-primary rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row gap-16 items-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-[120px]"></div>
        <div className="lg:w-1/3 z-10">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsHdlgboPJ25GLTdJYBCFRCKMYP7gtw5uY9hFNpxnk5xuM3XE2f2Z6syjj9HfR0e6wDsFDNqMYVUmm2TRg4RQ2SmN0KOZ4U_4wVRet3_-nFP7X1008b6TpKDBvN_bCsxoeB6hy3JUQHTHFjinC0dlpBTL2Hu3KT7EMsBgZPCwxYbwFlcY86ilchvTqaUtsVFukZjNe7DfIyBg0GzsOEXF2fZEZ_hGejkHLNPjE6V0koaQ9ve2OJ11QV0MhGobFqeCKLnLqm0jGrIs"
            alt="사육장 환경"
            className="rounded-[32px] shadow-2xl w-full aspect-square object-cover"
          />
        </div>
        <div className="lg:w-2/3 space-y-8 z-10">
          <div className="flex items-center gap-3">
            <PawPrint className="text-primary" size={32} />
            <h2 className="text-4xl font-display font-extrabold">교목성 사육 환경 팁</h2>
          </div>
          <p className="text-xl text-on-surface-variant leading-relaxed font-light">
            크레스티드게코는 자연에서 나무 위 생활을 하는 교목성 파충류입니다. 온도, 습도, 등반 공간을 안정적으로 맞춰주면 더 편안하게 쉬고 활동할 수 있어요.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
            <div className="flex flex-col gap-5 p-6 bg-white/25 rounded-3xl border border-white/30 shadow-sm">
              <Thermometer size={32} className="text-primary shrink-0" />
              <div>
                <h4 className="font-display font-bold text-lg mb-2">온도</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">22°C - 26°C 사이의 시원한 온도를 유지하세요.</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 p-6 bg-[#efe7fb]/60 rounded-3xl border border-white/30 shadow-sm">
              <Droplets size={32} className="text-tertiary shrink-0" />
              <div>
                <h4 className="font-display font-bold text-lg mb-2">습도</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">밤에는 촉촉하고 낮에는 살짝 마르는 리듬을 만들어주세요.</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 p-6 bg-primary-fixed/70 rounded-3xl border border-white/30 shadow-sm">
              <PawPrint size={32} className="text-primary shrink-0" />
              <div>
                <h4 className="font-display font-bold text-lg mb-2">등반 공간</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">가지와 잎사귀를 높낮이 있게 배치해 이동 동선을 만들어주세요.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
