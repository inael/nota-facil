import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const posts = [
  { slug: "como-calcular-media-ponderada", title: "Como Calcular Media Ponderada: Guia Completo", desc: "Aprenda a calcular a media ponderada passo a passo, com exemplos praticos.", date: "2026-12-01" },
  { slug: "nota-enem-como-funciona-tri", title: "Nota do ENEM: Como Funciona a TRI", desc: "Entenda a Teoria de Resposta ao Item e por que acertos iguais dao notas diferentes.", date: "2026-11-28" },
  { slug: "coeficiente-rendimento-o-que-e", title: "CR/CRA: O Que E e Como Calcular", desc: "Tudo sobre o Coeficiente de Rendimento Academico e sua importancia na universidade.", date: "2026-11-25" },
  { slug: "sistemas-notas-brasil-eua", title: "Sistemas de Notas: Brasil vs EUA", desc: "Compare os sistemas de avaliacao brasileiro e americano e saiba converter entre eles.", date: "2026-11-20" },
  { slug: "como-passar-na-prova-final", title: "Como Passar na Prova Final: Estrategias e Calculo", desc: "Descubra quanto precisa tirar e as melhores estrategias para a prova final.", date: "2026-11-15" },
];

export default function Blog() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Blog",
        name: "Blog NotaFacil", url: "https://nota.itbooster.com.br/blog",
        description: "Artigos sobre calculadoras academicas, notas, ENEM e vida universitaria.",
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Blog</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Blog NotaFacil</h1>
        <p className="text-gray-500 mb-8">Artigos sobre notas, calculadoras academicas, ENEM e vida universitaria.</p>
        <div className="space-y-6">
          {posts.map((p) => (
            <article key={p.slug} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
              <time className="text-xs text-gray-400">{new Date(p.date).toLocaleDateString("pt-BR")}</time>
              <h2 className="text-xl font-bold mt-1 mb-2">
                <Link href={`/blog/${p.slug}`} className="hover:text-emerald-600 transition-colors">{p.title}</Link>
              </h2>
              <p className="text-gray-500 text-sm">{p.desc}</p>
              <Link href={`/blog/${p.slug}`} className="text-emerald-600 text-sm font-medium hover:underline mt-2 inline-block">Ler artigo &rarr;</Link>
            </article>
          ))}
        </div>
        <MultiAd />
      </div>
    </>
  );
}
