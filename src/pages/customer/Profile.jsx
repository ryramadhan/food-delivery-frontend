import React, { useState } from 'react';
import { User, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { useAuth } from '../../hooks/useAuth.js';
import { ProfileForm } from '../../components/auth/ProfileForm.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { Card, CardContent, CardHeader } from '../../components/ui/Card.jsx';
import { ConfirmLogoutModal } from '../../components/modals/ConfirmLogoutModal.jsx';

export default function Profile() {
  const user = useAuthStore((s) => s.user);
  const { logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container>
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <User className="h-6 w-6 text-[#a1a1a1]" />
              <h1 className="text-2xl font-semibold text-white">Profil</h1>
            </div>

            <Card>
              <CardHeader className="border-b border-[#2a2a2a] p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1a1a1a] text-xl font-semibold text-[#a1a1a1]">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h2 className="font-semibold text-white">{user?.name || 'User'}</h2>
                    <p className="text-sm text-[#a1a1a1]">{user?.email}</p>
                    <span className="mt-1 inline-flex rounded-full bg-[#1a1a1a] px-2 py-0.5 text-xs font-medium text-[#a1a1a1]">
                      {user?.role || 'customer'}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <ProfileForm user={user} />
              </CardContent>
            </Card>

            <button
              onClick={() => setShowLogoutModal(true)}
              className="mt-6 w-full flex items-center justify-center gap-2 min-h-[48px] rounded-xl border-2 border-gray-800 text-gray-800 bg-transparent font-semibold hover:bg-gray-100 transition-all duration-150"
            >
              <LogOut className="w-5 h-5" />
              Keluar dari Akun
            </button>
          </div>
        </Container>
      </Section>

      <ConfirmLogoutModal
        isOpen={showLogoutModal}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutModal(false)}
      />
    </div>
  );
}
