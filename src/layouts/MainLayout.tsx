import { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface MainLayoutProps {
  title: string;
  intro?: ReactNode;
  isArticle?: boolean;
  children: ReactNode;
}

const MainLayout = ({ title, intro, isArticle = false, children }: MainLayoutProps) => (
  <div className="min-h-screen flex flex-col overflow-x-clip">
    <div className="bg-gradient-to-b from-sky to-[#D4F7FF] sky-fade page-gutter">
      <Navbar />
      <div className={isArticle ? 'max-w-4xl mx-auto pt-6 pb-10' : 'pt-6 pb-10 md:pt-8 md:pb-12'}>
        <h1 className={isArticle ? 'text-3xl md:text-[42px] !leading-[1.08]' : 'text-4xl md:text-[56px]'}>
          {title}
        </h1>
        {intro}
      </div>
    </div>
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

export default MainLayout;
