const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="text-sm font-semibold uppercase tracking-widest text-green-400">{eyebrow}</p>
    <h2 className="mt-1 text-3xl md:text-4xl font-bold">{title}</h2>
  </div>
);

export default SectionHeading;
