function PageHeader({ label, title, description }) {
  return (
    <header className="animate-fade-up py-16 md:py-24">
      {label && (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary">
          {label}
        </p>
      )}
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary">
          {description}
        </p>
      )}
    </header>
  );
}

export default PageHeader;