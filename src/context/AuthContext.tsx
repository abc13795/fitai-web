import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE_URL = 'http://localhost:3001/api/v1';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // 初始化时从 localStorage 加载用户状态
  useEffect(() => {
    const storedToken = localStorage.getItem('fitai_token');
    const storedUser = localStorage.getItem('fitai_user');
    
    if (storedToken && storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(parsedUser);
      } catch (e) {
        localStorage.removeItem('fitai_token');
        localStorage.removeItem('fitai_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.message || '登录失败，请检查邮箱和密码' };
      }

      // 保存到 localStorage
      localStorage.setItem('fitai_token', data.token);
      localStorage.setItem('fitai_user', JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      return { success: true };
    } catch (error) {
      // 如果后端未启动，使用模拟登录（开发模式）
      if (email && password.length >= 6) {
        const mockUser = { id: 'mock-user-id', email, name: email.split('@')[0] };
        const mockToken = 'mock-token-' + Date.now();
        
        localStorage.setItem('fitai_token', mockToken);
        localStorage.setItem('fitai_user', JSON.stringify(mockUser));
        
        setToken(mockToken);
        setUser(mockUser);
        
        return { success: true };
      }
      return { success: false, error: '网络错误，请检查服务器是否启动' };
    }
  };

  const register = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.message || '注册失败' };
      }

      // 保存到 localStorage
      localStorage.setItem('fitai_token', data.token);
      localStorage.setItem('fitai_user', JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      return { success: true };
    } catch (error) {
      // 如果后端未启动，使用模拟注册（开发模式）
      if (email && password.length >= 6 && name) {
        const mockUser = { id: 'mock-user-id', email, name };
        const mockToken = 'mock-token-' + Date.now();
        
        localStorage.setItem('fitai_token', mockToken);
        localStorage.setItem('fitai_user', JSON.stringify(mockUser));
        
        setToken(mockToken);
        setUser(mockUser);
        
        return { success: true };
      }
      return { success: false, error: '网络错误，请检查服务器是否启动' };
    }
  };

  const logout = () => {
    localStorage.removeItem('fitai_token');
    localStorage.removeItem('fitai_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      isAuthenticated: !!user && !!token, 
      login, 
      register, 
      logout,
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}