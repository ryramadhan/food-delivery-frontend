import React from 'react';
import { Mail, Phone, User as UserIcon, Shield } from 'lucide-react';
import { Input } from '../ui/Input.jsx';

export const ProfileForm = ({ user }) => {
  return (
    <div className="space-y-4">
      {/* Name Field */}
      <div>
        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
          <UserIcon className="h-4 w-4 text-[#6b6b6b]" />
          Nama Lengkap
        </label>
        <Input value={user?.name || ''} readOnly className="bg-[#1a1a1a]" />
      </div>

      {/* Email Field */}
      <div>
        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
          <Mail className="h-4 w-4 text-[#6b6b6b]" />
          Email
        </label>
        <Input value={user?.email || ''} readOnly className="bg-[#1a1a1a]" />
      </div>

      {/* Phone Field */}
      <div>
        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
          <Phone className="h-4 w-4 text-[#6b6b6b]" />
          Nomor HP
        </label>
        <Input value={user?.phone || '-'} readOnly className="bg-[#1a1a1a]" />
      </div>

      {/* Role */}
      <div>
        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-white">
          <Shield className="h-4 w-4 text-[#6b6b6b]" />
          Role
        </label>
        <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-2.5 text-sm capitalize text-white">
          {user?.role || 'customer'}
        </div>
      </div>

      <p className="text-xs text-[#6b6b6b]">
        Data profil diambil dari informasi akun Anda.
      </p>
    </div>
  );
};
