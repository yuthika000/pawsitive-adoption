import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { ICONS } from './constants';
import AdminPortal from './components/AdminPortal';
import CustomerPortal from './components/CustomerPortal';

const API_BASE_URL = '/api';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<'CHOICE' | 'CUSTOMER_SIGNIN' | 'CUSTOMER_SIGNUP' | 'ADMIN_LOGIN'>('CHOICE');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check for existing session
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      const userData = JSON.parse(userStr);
      setUser({
        id: userData.id,
        username: userData.name,
        role: userData.role === 'ADMIN' ? UserRole.ADMIN : UserRole.CUSTOMER
      });
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleCustomerAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (authView === 'CUSTOMER_SIGNUP' && (!formData.name || !formData.email || !formData.phone || !formData.password)) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }
    
    if (authView === 'CUSTOMER_SIGNIN' && (!formData.email || !formData.password)) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }
    
    try {
      const endpoint = authView === 'CUSTOMER_SIGNUP' ? '/auth/register' : '/auth/login';
      const payload = authView === 'CUSTOMER_SIGNUP' 
        ? { name: formData.name, email: formData.email, phone: formData.phone, password: formData.password }
        : { email: formData.email, password: formData.password };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        setUser({
          id: data.user.id,
          username: data.user.name,
          role: data.user.role === 'ADMIN' ? UserRole.ADMIN : UserRole.CUSTOMER
        });
        
        setAuthView('CHOICE');
        setFormData({ name: '', email: '', phone: '', password: '' });
      } else {
        // Handle different types of errors
        if (data.errors && Array.isArray(data.errors)) {
          // Validation errors
          const validationError = data.errors.map(err => err.msg).join(', ');
          setError(validationError);
        } else {
          // General errors
          setError(data.error || data.message || 'Authentication failed');
        }
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        setUser({
          id: data.user.id,
          username: data.user.name,
          role: data.user.role === 'ADMIN' ? UserRole.ADMIN : UserRole.CUSTOMER
        });
        
        setAuthView('CHOICE');
        setFormData({ name: '', email: '', phone: '', password: '' });
      } else {
        setError(data.error || data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setAuthView('CHOICE');
    setFormData({ name: '', email: '', phone: '', password: '' });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-sky-50 flex items-center justify-center p-4">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
          {/* Left Branding Side */}
          <div className="p-12 flex flex-col justify-center bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="mb-8 flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl text-white shadow-xl">
                  {ICONS.Paw('w-10 h-10')}
                </div>
                <div>
                  <h1 className="text-4xl font-bold brand tracking-tight mb-1">Pawsitive</h1>
                  <p className="text-orange-100 text-sm font-medium">Professional Pet Adoption</p>
                </div>
              </div>
              <h2 className="text-5xl font-bold mb-6 leading-tight">Every tail has a story.</h2>
              <p className="text-orange-100 text-lg leading-relaxed mb-8">Join our community and help us find loving homes for every pet. Your perfect companion is waiting.</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-orange-100">Professional matching system</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-orange-100">Real-time notifications</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-orange-100">Email confirmations</span>
                </div>
              </div>

              {/* Rescue Mission Section */}
              <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2 rounded-xl">
                    {ICONS.Heart('w-6 h-6')}
                  </div>
                  <h3 className="text-xl font-bold text-white">Our Rescue Mission</h3>
                </div>
                <p className="text-orange-100 text-sm leading-relaxed mb-4">
                  Our dedicated admin team rescues abandoned dogs and cats from roadside locations, providing them with medical care, shelter, and a second chance at happiness.
                </p>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-white/10 rounded-xl p-3">
                    <div className="text-2xl font-bold text-white mb-1">500+</div>
                    <div className="text-xs text-orange-100">Dogs Rescued</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3">
                    <div className="text-2xl font-bold text-white mb-1">350+</div>
                    <div className="text-xs text-orange-100">Cats Rescued</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-orange-100 text-xs">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Active rescue operations 24/7</span>
                </div>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-400 rounded-full opacity-30 blur-3xl"></div>
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-600 rounded-full opacity-30 blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
          </div>
          
          {/* Right Auth Side */}
          <div className="p-8 lg:p-12 flex flex-col justify-center min-h-[600px] bg-gradient-to-br from-white to-slate-50">
            <div className="w-full max-w-md mx-auto">
              {authView === 'CHOICE' && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="text-center mb-10">
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Ready to start your journey?</h3>
                    <p className="text-slate-600">Choose how you'd like to connect with us</p>
                  </div>
                  <div className="space-y-4">
                    <button 
                      onClick={() => setAuthView('CUSTOMER_SIGNIN')}
                      className="w-full group flex items-center justify-between p-6 rounded-3xl border-2 border-slate-100 hover:border-orange-500 hover:bg-gradient-to-r hover:from-orange-50 hover:to-orange-100 transition-all duration-300 text-left shadow-sm hover:shadow-lg"
                    >
                      <div>
                        <h4 className="font-bold text-xl text-slate-800 group-hover:text-orange-600 mb-1">I want to adopt</h4>
                        <p className="text-sm text-slate-500">Browse pets and find your perfect match</p>
                      </div>
                      <div className="text-slate-300 group-hover:text-orange-500 transition-colors">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => setAuthView('ADMIN_LOGIN')}
                      className="w-full group flex items-center justify-between p-6 rounded-3xl border-2 border-slate-100 hover:border-sky-500 hover:bg-gradient-to-r hover:from-sky-50 hover:to-sky-100 transition-all duration-300 text-left shadow-sm hover:shadow-lg"
                    >
                      <div>
                        <h4 className="font-bold text-xl text-slate-800 group-hover:text-sky-600 mb-1">Admin Portal</h4>
                        <p className="text-sm text-slate-500">Staff and shelter management</p>
                      </div>
                      <div className="text-slate-300 group-hover:text-sky-500 transition-colors">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {(authView === 'CUSTOMER_SIGNIN' || authView === 'CUSTOMER_SIGNUP') && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <button onClick={() => setAuthView('CHOICE')} className="text-slate-400 hover:text-orange-500 mb-6 flex items-center gap-2 text-sm font-semibold transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                    Back
                  </button>
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">
                      {authView === 'CUSTOMER_SIGNIN' ? 'Welcome Back!' : 'Join Pawsitive'}
                    </h3>
                    <p className="text-slate-600">
                      {authView === 'CUSTOMER_SIGNIN' ? 'Find your next best friend today.' : 'Start your journey to pet parenthood.'}
                    </p>
                  </div>

                  <form onSubmit={handleCustomerAuth} className="space-y-4">
                    {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold border border-red-100">{error}</div>}
                    
                    {authView === 'CUSTOMER_SIGNUP' && (
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-400 mb-1 ml-1 tracking-wider">Name</label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your name" 
                          className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1 ml-1 tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com" 
                        className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                      />
                    </div>

                    {authView === 'CUSTOMER_SIGNUP' && (
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-400 mb-1 ml-1 tracking-wider">Phone Number</label>
                        <input 
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 123-4567" 
                          className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1 ml-1 tracking-wider">Password</label>
                      <input 
                        type="password" 
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="••••••" 
                        className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-orange-100 hover:from-orange-600 hover:to-orange-700 transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Processing...' : (authView === 'CUSTOMER_SIGNIN' ? 'Sign In' : 'Create Account')}
                    </button>
                  </form>

                  <div className="mt-8 text-center">
                    <p className="text-sm text-slate-500">
                      {authView === 'CUSTOMER_SIGNIN' ? "Don't have an account? " : "Already have an account? "}
                      <button 
                        onClick={() => setAuthView(authView === 'CUSTOMER_SIGNIN' ? 'CUSTOMER_SIGNUP' : 'CUSTOMER_SIGNIN')}
                        className="text-orange-500 font-bold hover:underline transition-colors"
                      >
                        {authView === 'CUSTOMER_SIGNIN' ? 'Sign Up' : 'Sign In'}
                      </button>
                    </p>
                  </div>
                </div>
              )}

              {authView === 'ADMIN_LOGIN' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <button onClick={() => setAuthView('CHOICE')} className="text-slate-400 hover:text-sky-500 mb-6 flex items-center gap-2 text-sm font-semibold transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                    Back
                  </button>
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">Admin Portal</h3>
                    <p className="text-slate-600">Access management console</p>
                  </div>

                  <form onSubmit={handleAdminAuth} className="space-y-4">
                    {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold border border-red-100">{error}</div>}
                    
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1 ml-1 tracking-wider">Admin Email</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="admin@pawsitive.com" 
                        className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1 ml-1 tracking-wider">Access Key</label>
                      <input 
                        type="password" 
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="••••••" 
                        className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-sky-600 to-sky-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-sky-100 hover:from-sky-700 hover:to-sky-800 transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Processing...' : 'Login to Portal'}
                    </button>
                  </form>
                  <p className="mt-6 text-center text-[10px] text-slate-400 italic bg-slate-50 p-3 rounded-xl">Demo hint: admin@pawsitive.com / admin123</p>
                </div>
              )}

              <p className="mt-12 text-center text-slate-300 text-[10px] uppercase tracking-widest font-bold">
                Secure Cloud Powered Adoption Platform
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-sky-50">
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-1.5 rounded-lg text-white shadow-lg">
                {ICONS.Paw('w-6 h-6')}
              </div>
              <span className="text-2xl font-bold brand text-slate-900 tracking-tight">Pawsitive</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-slate-800">{user.username}</p>
                <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{user.role}</p>
              </div>
              <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white border border-slate-200 font-bold shadow-md ${user.role === UserRole.ADMIN ? 'bg-gradient-to-br from-sky-500 to-sky-600' : 'bg-gradient-to-br from-orange-500 to-orange-600'}`}>
                {user.username.charAt(0).toUpperCase()}
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200"
                title="Logout"
              >
                {ICONS.Logout('w-6 h-6')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pb-20">
        {user.role === UserRole.ADMIN ? (
          <AdminPortal />
        ) : (
          <CustomerPortal />
        )}
      </main>

      <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-slate-400 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="bg-white/10 p-1.5 rounded-lg text-white">
              {ICONS.Paw('w-5 h-5')}
            </div>
            <span className="text-xl font-bold brand text-white tracking-tight">Pawsitive</span>
          </div>
          <p className="max-w-md mx-auto mb-8 text-sm leading-relaxed">
            A world-class pet adoption system designed to connect hearts and paws. 
            Join us in our mission to find a home for every animal.
          </p>
          <div className="h-px w-24 bg-slate-700 mx-auto mb-8"></div>
          <p className="text-xs">© {new Date().getFullYear()} Pawsitive Adoption. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
