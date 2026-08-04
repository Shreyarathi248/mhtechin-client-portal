import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ClipboardCheck, FileText, FolderKanban, Gift, User, LifeBuoy,
  LogOut, Search, Bell, Menu, X, ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { initials, classNames } from '@/lib/utils';
import { markAllNotificationsRead } from '@/lib/store';
import { formatDate } from '@/lib/utils';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/onboarding', label: 'Onboarding', icon: ClipboardCheck },
  { to: '/agreement', label: 'Agreement', icon: FileText },
  { to: '/projects', label: 'My Projects', icon: FolderKanban },
  { to: '/referral', label: 'Referral', icon: Gift },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/support', label: 'Support', icon: LifeBuoy },
];

export default function AppLayout({ children }) {
  const { user, clientData, logout, updateData } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const unread = (clientData?.notifications || []).filter((n) => !n.read).length;

  const currentPage = NAV.find((n) => location.pathname.startsWith(n.to));

  const closeAll = () => {
    setNotifOpen(false);
    setProfileOpen(false);
  };

  const handleMarkAll = () => {
    markAllNotificationsRead();
    updateData((d) => ({ ...d, notifications: d.notifications.map((n) => ({ ...n, read: true })) }));
  };

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-5 h-16 border-b border-line shrink-0">
        <Logo />
        <span className="font-semibold text-ink text-[15px] tracking-tight">MHTECHIN</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              classNames(
                'flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-sub hover:bg-surface hover:text-ink',
              )
            }
          >
            <item.icon size={18} strokeWidth={2} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-line p-3">
        <button
          onClick={logout}
          className="flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium text-sub hover:bg-red-50 hover:text-red-600 transition-colors w-full"
        >
          <LogOut size={18} strokeWidth={2} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 bg-white border-r border-line flex-col fixed inset-y-0 left-0 z-30">
        {SidebarContent}
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-75 bg-white flex flex-col shadow-pop">
            {SidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-line h-16 flex items-center gap-3 px-4 lg:px-8">
          <button
            className="lg:hidden p-2 -ml-2 rounded-md text-sub hover:bg-surface"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          <div className="hidden sm:flex items-center gap-1.5 text-sm">
            <span className="text-sub">Portal</span>
            <ChevronRight size={14} className="text-gray-300" />
            <span className="text-ink font-medium">{currentPage?.label || 'Page'}</span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden md:flex relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sub pointer-events-none" />
              <input
                placeholder="Search…"
                className="h-9 w-56 lg:w-72 rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-gray-400 focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
              />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => { closeAll(); setNotifOpen((v) => !v); }}
                className="relative p-2 rounded-md text-sub hover:bg-surface hover:text-ink"
              >
                <Bell size={19} />
                {unread > 0 && (
                  <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-primary-500 text-white text-[10px] font-semibold flex items-center justify-center">
                    {unread}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-line shadow-pop overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-line">
                    <span className="text-sm font-semibold text-ink">Notifications</span>
                    {unread > 0 && (
                      <button onClick={handleMarkAll} className="text-xs text-primary-600 hover:underline">
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {(clientData?.notifications || []).map((n) => (
                      <div key={n.id} className={classNames('px-4 py-3 border-b border-line last:border-0 hover:bg-surface', !n.read && 'bg-primary-50/40')}>
                        <div className="flex items-start gap-2">
                          {!n.read && <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-500 shrink-0" />}
                          <div className={classNames('min-w-0', n.read && 'pl-4')}>
                            <p className="text-sm font-medium text-ink">{n.title}</p>
                            <p className="text-xs text-sub mt-0.5 leading-relaxed">{n.body}</p>
                            <p className="text-[11px] text-gray-400 mt-1">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => { closeAll(); setProfileOpen((v) => !v); }}
                className="flex items-center gap-2 p-1 pr-2 rounded-md hover:bg-surface"
              >
                <span className="h-8 w-8 rounded-full bg-primary-500 text-white text-xs font-semibold flex items-center justify-center">
                  {initials(user?.name)}
                </span>
                <span className="hidden sm:block text-sm font-medium text-ink max-w-[120px] truncate">{user?.name}</span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-line shadow-pop overflow-hidden">
                  <div className="px-4 py-3 border-b border-line">
                    <p className="text-sm font-semibold text-ink truncate">{user?.name}</p>
                    <p className="text-xs text-sub truncate">{user?.email}</p>
                  </div>
                  <div className="py-1">
                    <button onClick={() => { closeAll(); navigate('/profile'); }} className="w-full text-left px-4 py-2 text-sm text-ink hover:bg-surface flex items-center gap-2">
                      <User size={15} /> My Profile
                    </button>
                    <button onClick={() => { closeAll(); navigate('/support'); }} className="w-full text-left px-4 py-2 text-sm text-ink hover:bg-surface flex items-center gap-2">
                      <LifeBuoy size={15} /> Support
                    </button>
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                      <LogOut size={15} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Click-away for dropdowns */}
        {(notifOpen || profileOpen) && (
          <div className="fixed inset-0 z-10" onClick={closeAll} />
        )}

        <main className="flex-1 px-4 lg:px-8 py-6 lg:py-8 max-w-container mx-auto w-full">{children}</main>

        <Footer />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-white px-4 lg:px-8 py-6 mt-auto">
      <div className="max-w-container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-sub">
        <p>© {new Date().getFullYear()} MHTECHIN Technologies. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link to="/support" className="hover:text-ink">Contact</Link>
          <span className="hover:text-ink cursor-default">Privacy Policy</span>
          <span className="hover:text-ink cursor-default">Terms</span>
        </div>
      </div>
    </footer>
  );
}

export function Logo() {
  return (
    <div className="h-8 w-8 rounded-lg bg-primary-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
      M
    </div>
  );
}
