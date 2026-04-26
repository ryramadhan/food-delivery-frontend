import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent, CardHeader } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container>
          <div className="mx-auto w-full max-w-md">
            <Card>
              <CardHeader className="p-6 pb-0">
                <h1 className="text-xl font-semibold text-white">Login</h1>
                <p className="mt-1 text-sm text-[#a1a1a1]">Masuk untuk melanjutkan checkout dan melihat pesanan.</p>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-2 text-sm text-[#a1a1a1]">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                      <Mail className="h-4 w-4 text-[#6b6b6b]" />
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
                      <Lock className="h-4 w-4 text-[#6b6b6b]" />
                      Password
                    </label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                      minLength={8}
                    />
                    <p className="mt-1 text-xs text-[#6b6b6b]">
                      Minimal 8 karakter
                    </p>
                  </div>

                  <Button type="submit" className="w-full gap-2" disabled={loading || !email || !password}>
                    {loading ? 'Logging in…' : (
                      <>
                        Login
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-[#a1a1a1]">
                    Belum punya akun?{' '}
                    <Link className="font-medium text-white hover:text-[#e5e5e5] underline" to="/register">
                      Register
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
