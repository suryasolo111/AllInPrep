import React, { useState } from 'react';
import { UserCheck, ShieldCheck, User, Sparkles, Edit3, ShieldAlert } from 'lucide-react';
import { getStoredPersona, setStoredPersona } from '../utils/storage';

export const USER_ROLES = [
  { id: 'Guest', label: 'Guest User', icon: User, color: 'text-slate-400', desc: 'Browse public official notices & exam specs' },
  { id: 'Student', label: 'Student Aspirant', icon: UserCheck, color: 'text-indigo-400', desc: 'Unlimited practice, PYQs, mock tests, and AI tools' },
  { id: 'Content Editor', label: 'Content Editor', icon: Edit3, color: 'text-cyan-400', desc: 'Draft official notices, edit syllabus topics & questions' },
  { id: 'Administrator', label: 'Super Admin', icon: ShieldCheck, color: 'text-rose-400', desc: 'Verify official notices, grant admin permissions & audit logs' }
];

export default function PersonaSelector({ currentRole, onRoleChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (roleId) => {
    setStoredPersona(roleId);
    onRoleChange(roleId);
    setIsOpen(false);
  };

  const activeRoleObj = USER_ROLES.find(r => r.id === currentRole) || USER_ROLES[1];
  const IconComp = activeRoleObj.icon;

  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold transition-all cursor-pointer"
        title="Switch User Role Persona"
      >
        <div className="flex items-center gap-2.5">
          <IconComp className={`w-4 h-4 ${activeRoleObj.color}`} />
          <span className="text-slate-200">{activeRoleObj.label}</span>
        </div>
        <span className="bg-indigo-500/20 text-indigo-300 text-[9px] px-1.5 py-0.5 rounded-lg uppercase font-bold tracking-wide">
          Role
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 bottom-full mb-2 w-72 glass-panel p-2 shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="px-3 py-2 border-b border-slate-800 mb-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Switch View Persona</p>
            <p className="text-[11px] text-slate-500">Test platform capabilities across different user roles</p>
          </div>
          <div className="space-y-1">
            {USER_ROLES.map((role) => {
              const RoleIcon = role.icon;
              const isSelected = currentRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => handleSelect(role.id)}
                  className={`w-full text-left p-2 rounded-lg flex items-start gap-3 transition-colors ${
                    isSelected ? 'bg-indigo-600/20 border border-indigo-500/40' : 'hover:bg-slate-800/60'
                  }`}
                >
                  <RoleIcon className={`w-5 h-5 mt-0.5 ${role.color}`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-200">{role.label}</span>
                      {isSelected && (
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 rounded font-bold">Active</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{role.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
