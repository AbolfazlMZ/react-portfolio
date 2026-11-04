function PageTitle({ title, desc = null }) {
  return (
    <div className="w-full text-left my-8 md:my-16">
      <h2 className="font-semibold text-3xl">
        <span className="text-primary">/</span>
        {title}
      </h2>

      {desc && <p className="mt-4">{desc}</p>}
    </div>
  );
}

export default PageTitle;
