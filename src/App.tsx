import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/lib/store';
import { Sidebar, BottomNav, MobileTopBar } from '@/components/Shell';
import { ToastHost } from '@/components/ToastHost';
import Landing from '@/pages/Landing';
import Dashboard from '@/pages/Dashboard';
import Feed from '@/pages/Feed';
import Recommendations from '@/pages/Recommendations';
import Profile from '@/pages/Profile';
import Analytics from '@/pages/Analytics';
import Architecture from '@/pages/Architecture';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-bg min-h-screen text-slate-100 flex">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <MobileTopBar />
            <main className="flex-1 pb-20 md:pb-8">
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/feed" element={<Feed />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/architecture" element={<Architecture />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
          <BottomNav />
          <ToastHost />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
