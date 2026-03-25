import Header from './Header';
import Footer from './Footer';
import SEOHead from '@/components/seo/SEOHead';
import ChatWidget from '@/components/chat/ChatWidget';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title, description }) => {
  return (
    <>
      <SEOHead title={title} description={description} />
      <Header />
      <main className="pt-16 md:pt-20 min-h-screen">
        {children}
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
};

export default Layout;
