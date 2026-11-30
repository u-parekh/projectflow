import { useState } from 'react';
import { Outlet } from 'react-router';
import { Menu } from 'lucide-react';
import { Sidebar } from './Sidebar.jsx';
import { Logo } from '../components/Logo.jsx';
import { Dialog } from '../components/Dialog.jsx';
import { IconButton } from '../components/Button.jsx';
import { Toaster } from '../components/Toaster.jsx';
import { ConnectionIndicator } from '../components/ConnectionIndicator.jsx';
import { useProjectSocket } from '../features/realtime/useProjectSocket.js';

export default function AppLayout() {
  useProjectSocket();
  const [isNavOpen, setNavOpen] = useState(false);
  const closeNav = () => setNavOpen(false);

  return (
    <div className="min-h-dvh lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-zinc-200 lg:flex">
        <Sidebar />
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white px-4 lg:hidden">
        <IconButton icon={Menu} label="Open navigation" onClick={() => setNavOpen(true)} />
        <Logo />
        <ConnectionIndicator className="ml-auto" />
      </header>

      {isNavOpen && (
        <Dialog
          onClose={closeNav}
          aria-label="Navigation"
          className="drawer m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-white p-0 shadow-xl"
        >
          <Sidebar onNavigate={closeNav} onClose={closeNav} />
        </Dialog>
      )}

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <Outlet />
      </main>

      <Toaster />
    </div>
  );
}
