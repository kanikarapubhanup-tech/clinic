import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  isAuthenticated?: boolean;
  userRole?: 'patient' | 'doctor' | 'admin';
  userName?: string;
  userAvatar?: string;
}

export function Layout({ 
  children, 
  isAuthenticated = false,
  userRole = 'patient',
  userName,
  userAvatar,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        isAuthenticated={isAuthenticated}
        userRole={userRole}
        userName={userName}
        userAvatar={userAvatar}
      />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
