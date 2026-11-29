// Practice 18: login and text size. Review it out loud first, then fix it to match the target.
import { createContext, useContext, useState } from 'react';
import { RenderCount } from '../shared/RenderCount';

type User = { name: string; photo: string };
type AppState = {
  user: User | null;
  setUser: (user: User | null) => void;
  size: number;
  setSize: (size: number) => void;
};

const demoUser: User = { name: 'Ann Lee', photo: '/favicon.svg' };
const demoToken = 'demo-token-123';
const AppContext = createContext<AppState | null>(null);

function useApp() {
  const app = useContext(AppContext);
  if (!app) throw new Error('useApp must be used inside AppProvider');
  return app;
}

function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(demoUser);
  const [size, setSize] = useState(16);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <AppContext value={{ user, setUser, size, setSize }}>
      <button type="button" aria-expanded={isHelpOpen} onClick={() => setIsHelpOpen(!isHelpOpen)}>Help</button>
      {isHelpOpen && <p>Ask your support coordinator.</p>}
      {children}
    </AppContext>
  );
}

function UserCard() {
  const { user } = useApp();
  return (
    <div>
      <img src={user!.photo} width={32} height={32} /> {user!.name} <RenderCount name="Card" />
    </div>
  );
}

function LoginButtons() {
  const { setUser } = useApp();

  function handleLogin() {
    localStorage.setItem('token', demoToken);
    setUser(demoUser);
  }

  return (
    <>
      <button type="button" onClick={handleLogin}>Log in</button>
      <button type="button" onClick={() => setUser(null)}>Log out</button>
    </>
  );
}

function PlanText() {
  const { size, setSize } = useApp();
  return (
    <>
      <button type="button" onClick={() => setSize(size + 2)}>Bigger text</button>
      <p style={{ fontSize: size }}>Your plan ends in June.</p>
    </>
  );
}

export default function P18() {
  return (
    <AppProvider>
      <UserCard />
      <LoginButtons />
      <PlanText />
    </AppProvider>
  );
}
