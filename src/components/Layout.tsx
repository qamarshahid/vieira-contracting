import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import SEO from './SEO';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  noindex?: boolean;
}

export default function Layout({ 
  children, 
  title, 
  description, 
  keywords, 
  image,
  noindex 
}: LayoutProps) {
  return (
    <>
      <SEO 
        title={title}
        description={description}
        keywords={keywords}
        image={image}
        noindex={noindex}
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow" role="main">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
