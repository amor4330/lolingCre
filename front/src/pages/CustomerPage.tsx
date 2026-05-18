import { Info } from 'lucide-react';
import type { Page } from '../types';

interface Props {
  setPage: (p: Page) => void;
}

export const CustomerPage = ({ setPage }: Props) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-20 text-center">
      <Info size={64} className="text-outline mb-6" />
      <h2 className="text-3xl font-display font-bold text-primary mb-2">고객센터 준비 중입니다</h2>
      <p className="text-outline">
        Loling Cre에 방문해주셔서 감사합니다. <br />
        고객님의 편의를 위한 고객센터 기능은 곧 업데이트될 예정입니다.
      </p>
      <button onClick={() => setPage('home')} className="mt-10 text-primary font-bold underline">
        메인으로 돌아가기
      </button>
    </div>
  );
};
