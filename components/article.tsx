import type { Article } from "@/content/articles";
export function ArticleView({ a }: { a: Article }) {
  return (
    <article className="pb-24">
      <header className="purple rounded-b-2xl px-6 pb-16 pt-40 text-center"><h1 className="mx-auto max-w-3xl text-4xl md:text-6xl">{a.title}</h1><p className="mt-4 text-white/70">{a.summary}</p></header>
      <div className="prose mx-auto mt-14 max-w-2xl px-6">
        {a.body.split("\n\n").map((block, i) => {
          const lines = block.split("\n");
          const head = lines[0].startsWith("## ") ? lines.shift()!.slice(3) : null;
          return <div key={i}>{head && <h2>{head}</h2>}{lines.length > 0 && (lines[0].startsWith("- ") ? <ul>{lines.map((l) => <li key={l}>{l.slice(2)}</li>)}</ul> : <p>{lines.join(" ")}</p>)}</div>;
        })}
      </div>
    </article>
  );
}
