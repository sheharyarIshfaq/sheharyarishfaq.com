import home from "@content/home.json";

export function Now() {
  const { title, text } = home.now;

  return (
    <section aria-labelledby="now-title" className="grid gap-8 pt-(--section-gap) md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-12">
      <h2 id="now-title" className="text-[32px] leading-[1.02] md:text-[46px]">
        {title}
      </h2>
      <p className="max-w-[68ch] text-[17px] leading-[1.65] md:text-[19px]">{text}</p>
    </section>
  );
}
