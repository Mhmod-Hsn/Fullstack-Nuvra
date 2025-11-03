interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function PageLayout({ children, className = "" }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-gray-950">
      <main className={`flex min-h-screen w-full max-w-3xl flex-col items-center justify-center text-center py-32 px-16 bg-white dark:bg-gray-950 sm:items-start ${className}`}>
        {children}
      </main>
    </div>
  );
}

interface PageTitleProps {
  children: React.ReactNode;
}

export function PageTitle({ children }: PageTitleProps) {
  return <h1 className="text-6xl w-full mb-8 font-bold">{children}</h1>;
}

interface PageContentProps {
  children: React.ReactNode;
}

export function PageContent({ children }: PageContentProps) {
  return <div className="text-xl w-full space-y-4">{children}</div>;
}
