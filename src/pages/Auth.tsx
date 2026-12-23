import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error } = isLogin
        ? await signIn(email, password)
        : await signUp(email, password);

      if (error) {
        setError(error.message);
      } else if (!isLogin) {
        setError('Account created! Please sign in.');
        setIsLogin(true);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#0b1020' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ background: 'linear-gradient(135deg, #5df2c4, #3498db)' }}>
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">University Control Panel</h1>
          <p className="text-gray-400">Prit's Personal Dashboard</p>
        </div>

        <div className="rounded-lg p-8 shadow-xl" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className="flex-1 py-2 px-4 rounded-lg font-medium transition-all"
              style={{
                background: isLogin ? '#5df2c4' : 'transparent',
                color: isLogin ? '#0b1020' : '#5df2c4',
                border: `1px solid ${isLogin ? '#5df2c4' : 'rgba(93, 242, 196, 0.3)'}`
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className="flex-1 py-2 px-4 rounded-lg font-medium transition-all"
              style={{
                background: !isLogin ? '#5df2c4' : 'transparent',
                color: !isLogin ? '#0b1020' : '#5df2c4',
                border: `1px solid ${!isLogin ? '#5df2c4' : 'rgba(93, 242, 196, 0.3)'}`
              }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5df2c4' }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg outline-none transition-all"
                style={{
                  background: '#0b1020',
                  border: '1px solid rgba(93, 242, 196, 0.3)',
                  color: 'white'
                }}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5df2c4' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-2 rounded-lg outline-none transition-all"
                style={{
                  background: '#0b1020',
                  border: '1px solid rgba(93, 242, 196, 0.3)',
                  color: 'white'
                }}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg text-sm" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-medium transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background: '#5df2c4', color: '#0b1020' }}
            >
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-medium hover:underline"
              style={{ color: '#5df2c4' }}
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
