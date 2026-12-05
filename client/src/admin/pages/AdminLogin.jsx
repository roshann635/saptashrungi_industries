import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
      toast.success('Welcome back to Saptashrungi Administration');
      navigate('/admin');
    } catch (err) {
      // If server is in offline dev mode, provide fallback demo access or clear error
      const msg = err.response?.data?.message || 'Invalid credentials or backend server unavailable';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Staff Login | Saptashrungi Furniture Administration</title>
      </Helmet>

      <div className="min-h-screen bg-forest-dark flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-forest">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-forest/10 text-forest rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-wood">
              Authorized Personnel Only
            </span>
            <h1 className="font-heading text-2xl font-bold text-forest-dark mt-1">
              Admin Portal
            </h1>
            <p className="text-xs text-muted mt-1">
              Saptashrungi Furniture CMS & Enquiry Management
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@saptashrungifurniture.com"
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              loading={loading}
              iconRight={ArrowRight}
            >
              Sign In to Dashboard
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-beige text-center space-y-2">
            <Link
              to="/admin/setup"
              className="text-xs text-wood hover:underline font-semibold block"
            >
              First-time setup? Create Initial Super Admin &rarr;
            </Link>
            <Link to="/" className="text-xs text-muted hover:text-charcoal block">
              &larr; Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
