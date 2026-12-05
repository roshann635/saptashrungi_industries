import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { ShieldAlert, User, Mail, Lock, CheckCircle2 } from 'lucide-react';
import { authAPI } from '../../services/api';
import Button from '../../components/common/Button';

const AdminSetup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('Manoj Chavan');
  const [email, setEmail] = useState('industries.saptashrungi@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }

    try {
      setLoading(true);
      await authAPI.setup({ name, email, password });
      toast.success('Admin account established! Please log in.');
      navigate('/admin/login');
    } catch (err) {
      const msg = err.response?.data?.message || 'Setup error. Admin account might already exist.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Initial Administrator Setup | Saptashrungi Furniture</title>
      </Helmet>

      <div className="min-h-screen bg-forest-dark flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-forest">
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-wood/10 text-wood rounded-2xl flex items-center justify-center mx-auto mb-3">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-wood">
              System Initialization
            </span>
            <h1 className="font-heading text-2xl font-bold text-forest-dark mt-1">
              Create Admin Account
            </h1>
            <p className="text-xs text-muted mt-1">
              Configure the initial super-administrator credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Proprietor / Admin Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Admin Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Secure Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-ivory rounded-xl border border-beige focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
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
              icon={CheckCircle2}
            >
              Complete Setup & Create Admin
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/admin/login" className="text-xs text-muted hover:text-charcoal">
              &larr; Already configured? Go to Login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSetup;
