import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { Link } from 'react-router-dom';
import { Mail, User as UserIcon, Phone, Lock, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent, CardHeader } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';

export const Register = () => {
  const [formData, setFormData] = useState({
    email: '', name: '', phone: '', password: '', passwordConfirm: ''
  });
  const { register, loading, error } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    register(
      formData.email, formData.name, formData.phone,
      formData.password, formData.passwordConfirm, 'customer'
    );
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container>
          <div className="mx-auto w-full max-w-md">
            <Card>
              <CardHeader className="p-6 pb-0">
                <h1 className="text-xl font-semibold text-white">Register</h1>
                <p className="mt-1 text-sm text-[#a1a1a1]">Buat akun untuk mulai memesan.</p>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-2 text-sm text-[#a1a1a1]">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Email Field */}
                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                        <Mail className="h-4 w-4 text-[#6b6b6b]" />
                        Email
                      </label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="nama@email.com"
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />
                      <p className="mt-1 text-xs text-[#6b6b6b]">
                        Gunakan email aktif untuk verifikasi
                      </p>
                    </div>

                    {/* Name Field */}
                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                        <UserIcon className="h-4 w-4 text-[#6b6b6b]" />
                        Nama lengkap
                      </label>
                      <Input 
                        name="name" 
                        type="text" 
                        placeholder="Nama kamu" 
                        onChange={handleChange} 
                        required 
                        minLength={2}
                      />
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                        <Phone className="h-4 w-4 text-[#6b6b6b]" />
                        Nomor HP
                      </label>
                      <Input
                        name="phone"
                        type="tel"
                        placeholder="08xxxxxxxxxx"
                        onChange={handleChange}
                        autoComplete="tel"
                        required
                        pattern="08[0-9]{8,11}"
                      />
                      <p className="mt-1 text-xs text-[#6b6b6b]">
                        Format: 08xxxxxxxxxx (10-13 digit)
                      </p>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                        <Lock className="h-4 w-4 text-[#6b6b6b]" />
                        Password
                      </label>
                      <Input
                        name="password"
                        type="password"
                        placeholder="Minimal 8 karakter"
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                        minLength={8}
                      />
                      <p className="mt-1 text-xs text-[#6b6b6b]">
                        Minimal 8 karakter, kombinasi huruf dan angka
                      </p>
                    </div>

                    {/* Password Confirm Field */}
                    <div>
                      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                        <CheckCircle2 className="h-4 w-4 text-[#6b6b6b]" />
                        Konfirmasi password
                      </label>
                      <Input
                        name="passwordConfirm"
                        type="password"
                        placeholder="Ulangi password"
                        onChange={handleChange}
                        autoComplete="new-password"
                        required
                        minLength={8}
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full gap-2" 
                    disabled={loading || !formData.email || !formData.name || !formData.phone || !formData.password || !formData.passwordConfirm}
                  >
                    {loading ? 'Registering…' : (
                      <>
                        Register
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-[#a1a1a1]">
                    Sudah punya akun?{' '}
                    <Link className="font-medium text-white hover:text-[#e5e5e5] underline" to="/login">
                      Login
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
};
