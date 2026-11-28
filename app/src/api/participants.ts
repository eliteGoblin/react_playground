// Fake API for lessons 13, 14 and 16.
// Random delay (200 to 1500 ms) so you can SEE race conditions; fails about 10% of the time so you SEE errors.

export type Participant = {
  id: number;
  name: string;
  ndisNumber: string;
  budget: number;
  active: boolean;
};

export const participants: Participant[] = [
  { id: 1, name: 'Ann Lee', ndisNumber: '430000001', budget: 52000, active: true },
  { id: 2, name: 'Bob Nguyen', ndisNumber: '430000002', budget: 31000, active: true },
  { id: 3, name: 'Chen Wei', ndisNumber: '430000003', budget: 78000, active: false },
  { id: 4, name: 'Dana Smith', ndisNumber: '430000004', budget: 45000, active: true },
  { id: 5, name: 'Eli Brown', ndisNumber: '430000005', budget: 26000, active: false },
  { id: 6, name: 'Fatima Khan', ndisNumber: '430000006', budget: 61000, active: true },
  { id: 7, name: 'Annabel Cho', ndisNumber: '430000007', budget: 39000, active: true },
];

export function searchParticipants(query: string, signal?: AbortSignal): Promise<Participant[]> {
  return new Promise((resolve, reject) => {
    const delay = 200 + Math.random() * 1300;
    const timer = setTimeout(() => {
      if (Math.random() < 0.1) return reject(new Error('Server error (500)'));
      const q = query.trim().toLowerCase();
      resolve(participants.filter(p => p.name.toLowerCase().includes(q)));
    }, delay);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}
