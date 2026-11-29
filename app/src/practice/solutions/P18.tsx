// SPOILERS: answer key for practice 18.
// 1. The provider creates a new value object on every render. Opening Help renders the provider, so every
//    component that reads the context renders too. Use useMemo.
// 2. The text size is in the same context as the user, so a new text size also renders UserCard. useMemo
//    can't fix this, because the size really changes. Use a separate context for the text size.
// 3. user!.name hides the fact that user can be null, so logging out crashes the page. Handle null.
// 4. Security: the login token is saved in localStorage, where any script on this site can read it. Let the
//    server keep it in an httpOnly cookie, which JavaScript can't read.
// 5. Accessibility: the photo has no alt. The name is next to it, so the photo is decorative: use alt="".
// Good code to mention: the hooks throw a clear error if someone forgets the provider.
import { createContext, useContext, useMemo, useState } from 'react';
import { RenderCount } from '../../shared/RenderCount';

type User = { name: string; photo: string };
type Session = { user: User | null; setUser: (user: User | null) => void };
type TextSize = { size: number; setSize: (size: number) => void };

const demoUser: User = { name: 'Ann Lee', photo: '/favicon.svg' };
const SessionContext = createContext<Session | null>(null);
const TextSizeContext = createContext<TextSize | null>(null);

function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside AppProvider');
  return session;
}

function useTextSize() {
  const textSize = useContext(TextSizeContext);
  if (!textSize) throw new Error('useTextSize must be used inside AppProvider');
  return textSize;
}

function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(demoUser);
  const [size, setSize] = useState(16);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const session = useMemo(() => ({ user, setUser }), [user]);
  const textSize = useMemo(() => ({ size, setSize }), [size]);

  return (
    <SessionContext value={session}>
      <TextSizeContext value={textSize}>
        <button type="button" aria-expanded={isHelpOpen} onClick={() => setIsHelpOpen(!isHelpOpen)}>Help</button>
        {isHelpOpen && <p>Ask your support coordinator.</p>}
        {children}
      </TextSizeContext>
    </SessionContext>
  );
}

function UserCard() {
  const { user } = useSession();
  if (!user) return <p>Please log in.</p>;
  return (
    <div>
      <img src={user.photo} alt="" width={32} height={32} /> {user.name} <RenderCount name="Card" />
    </div>
  );
}

function LoginButtons() {
  const { setUser } = useSession();
  return (
    <>
      {/* In a real app, the server checks the login and sets the cookie. */}
      <button type="button" onClick={() => setUser(demoUser)}>Log in</button>
      <button type="button" onClick={() => setUser(null)}>Log out</button>
    </>
  );
}

function PlanText() {
  const { size, setSize } = useTextSize();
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
