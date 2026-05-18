export interface ShopEvent {
  name: string;
  venue?: string;
  start: string;
  end: string;
}

export type EventStatus = '예정' | '진행 중' | '종료';

export const events: ShopEvent[] = [
  { name: '코리아애니멀포럼', venue: '수원 메쎄', start: '2026-08-15T00:00', end: '2026-05-16T18:00' },
  { name: '코리아애니멀포럼', venue: '수원 메쎄', start: '2026-05-15T00:00', end: '2026-05-16T18:00' },
  { name: '코리아애니멀포럼', venue: '수원 메쎄', start: '2026-04-28T00:00', end: '2026-04-30T18:00' },
  { name: '코리아애니멀포럼', venue: '수원 메쎄', start: '2026-04-25T00:00', end: '2026-04-26T18:00' },
  { name: '파충류동반자', venue: '대전 컨벤션센터', start: '2026-04-11T00:00', end: '2026-04-12T18:00' },
  { name: '파충류 동반자', venue: '수원 컨벤션센터', start: '2026-02-21T00:00', end: '2026-02-22T18:00' },
  { name: '대구 밀림 페어', start: '2026-01-31T00:00', end: '2026-02-01T00:00' },
];

export const getEventStatus = (now: Date, start: Date, end: Date): EventStatus => {
  if (now.getTime() > end.getTime()) return '종료';
  if (now.getTime() < start.getTime()) return '예정';
  return '진행 중';
};

export const formatKoreanDateTime = (d: Date) => {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hour = d.getHours();
  const period = hour < 12 ? '오전' : '오후';
  const h12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${mm}.${dd} (${period} ${h12}시)`;
};

export const sortEventsForDisplay = (now: Date, items: ShopEvent[]): ShopEvent[] => {
  const order: Record<EventStatus, number> = { '진행 중': 0, '예정': 1, '종료': 2 };
  return [...items].sort((a, b) => {
    const sa = getEventStatus(now, new Date(a.start), new Date(a.end));
    const sb = getEventStatus(now, new Date(b.start), new Date(b.end));
    if (order[sa] !== order[sb]) return order[sa] - order[sb];
    return new Date(b.start).getTime() - new Date(a.start).getTime();
  });
};
