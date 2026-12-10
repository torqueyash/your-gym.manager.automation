import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type Role = 'member' | 'owner';

interface AppState {
  role: Role;
  memberName: string;
  loggedIn: boolean;
  attendanceMarked: boolean;
  setRole: (r: Role) => void;
  login: () => void;
  logout: () => void;
  markAttendance: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('member');
  const [loggedIn, setLoggedIn] = useState(false);
  const [attendanceMarked, setAttendanceMarked] = useState(false);

  const login = useCallback(() => setLoggedIn(true), []);
  const logout = useCallback(() => {
    setLoggedIn(false);
    setRole('member');
  }, []);
  const markAttendance = useCallback(() => setAttendanceMarked(true), []);

  const value = useMemo(
    () => ({ role, memberName: 'Alex', loggedIn, attendanceMarked, setRole, login, logout, markAttendance }),
    [role, loggedIn, attendanceMarked, login, logout, markAttendance]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
