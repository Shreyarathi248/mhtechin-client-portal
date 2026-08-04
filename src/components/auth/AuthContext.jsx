import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as store from '@/lib/store';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const refresh = useCallback(() => {
    const result = store.getClientData();
    if (result) {
      setUser(result.user);
      setClientData(result.data);
    } else {
      setUser(null);
      setClientData(null);
    }
    return result;
  }, []);

  useEffect(() => {
    refresh();
    setLoading(false);
  }, [refresh]);

  const doSignup = useCallback((payload) => store.signup(payload), []);
  const doVerify = useCallback((payload) => store.verifyEmail(payload), []);
  const doResend = useCallback((payload) => store.resendOtp(payload), []);

  const doLogin = useCallback(
    (payload) => {
      const res = store.login(payload);
      if (res.ok) refresh();
      return res;
    },
    [refresh],
  );

  const doLogout = useCallback(() => {
    store.logout();
    setUser(null);
    setClientData(null);
    navigate('/');
  }, [navigate]);

  const updateData = useCallback(
    (updater) => {
      const res = store.saveClientData(updater);
      if (res) setClientData(res.data);
      return res;
    },
    [],
  );

  const value = {
    user,
    clientData,
    loading,
    refresh,
    signup: doSignup,
    verify: doVerify,
    resendOtp: doResend,
    login: doLogin,
    logout: doLogout,
    updateData,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
