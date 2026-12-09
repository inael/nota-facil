import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function Artigo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: "Sistemas de Notas: Brasil vs EUA", datePublished: "2026-11-20", author: { "@type": "Organization", name: "NotaFacil" } }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <Link href="/blog" className="hover:text-emerald-600">Blog</Link> &gt; <span className="text-gray-700">Brasil vs EUA</span></nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">20/11/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Sistemas de Notas: Comparando Brasil e Estados Unidos</h1>
          <p className="text-gray-600">Se voce esta pensando em fazer intercambio, pos-graduacao no exterior ou simplesmente quer entender como funciona a avaliacao em universidades americanas, este artigo compara os principais sistemas de notas usados no Brasil e nos Estados Unidos, com tabelas de conversao praticas.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Sistema brasileiro (0 a 10)</h2>
          <p className="text-gray-600">O sistema mais comum no Brasil usa a escala numerica de 0 a 10, com uma casa decimal. A media para aprovacao varia entre 5 e 7, dependendo da instituicao. Universidades federais geralmente usam 5 ou 6 como minimo, enquanto algumas particulares exigem 7. A nota e composta por provas, trabalhos, participacao e outros criterios definidos pelo professor.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Sistema americano (A a F / GPA)</h2>
          <p className="text-gray-600">Nos EUA, as notas sao atribuidas em letras: A (excelente), B (bom), C (satisfatorio), D (minimo) e F (reprovado). Muitas universidades usam variacoes com + e -, resultando em 13 niveis. Cada letra corresponde a um valor numerico para calcular o GPA (Grade Point Average): A=4.0, B=3.0, C=2.0, D=1.0, F=0.0. O GPA e a media ponderada desses valores pelos creditos de cada disciplina.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Tabela de conversao aproximada</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-gray-600 border-collapse">
              <thead><tr className="bg-gray-100"><th className="border p-2">Brasil (0-10)</th><th className="border p-2">Brasil (0-100)</th><th className="border p-2">EUA (Letra)</th><th className="border p-2">GPA</th><th className="border p-2">Conceito BR</th></tr></thead>
              <tbody>
                <tr><td className="border p-2 text-center">9.0 - 10.0</td><td className="border p-2 text-center">90 - 100</td><td className="border p-2 text-center">A</td><td className="border p-2 text-center">4.0</td><td className="border p-2 text-center">A</td></tr>
                <tr><td className="border p-2 text-center">8.0 - 8.9</td><td className="border p-2 text-center">80 - 89</td><td className="border p-2 text-center">B+/B</td><td className="border p-2 text-center">3.0 - 3.3</td><td className="border p-2 text-center">B</td></tr>
                <tr><td className="border p-2 text-center">7.0 - 7.9</td><td className="border p-2 text-center">70 - 79</td><td className="border p-2 text-center">B-/C+</td><td className="border p-2 text-center">2.7 - 3.0</td><td className="border p-2 text-center">B</td></tr>
                <tr><td className="border p-2 text-center">5.0 - 6.9</td><td className="border p-2 text-center">50 - 69</td><td className="border p-2 text-center">C/D</td><td className="border p-2 text-center">1.0 - 2.0</td><td className="border p-2 text-center">C/D</td></tr>
                <tr><td className="border p-2 text-center">0.0 - 4.9</td><td className="border p-2 text-center">0 - 49</td><td className="border p-2 text-center">F</td><td className="border p-2 text-center">0.0</td><td className="border p-2 text-center">E</td></tr>
              </tbody>
            </table>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Cuidados na conversao</h2>
          <p className="text-gray-600">Nao existe uma conversao oficial universal entre os sistemas. Cada universidade americana pode ter seus proprios criterios de conversao para notas estrangeiras. Ao se candidatar para programas no exterior, e importante verificar os criterios especificos da instituicao. Alguns programas pedem que voce envie o historico escolar oficial com as notas originais, e eles mesmos fazem a conversao internamente.</p>
          <p className="text-gray-600">Servicos como WES (World Education Services) oferecem avaliacao oficial de credenciais internacionais, convertendo seu historico brasileiro para o padrao americano. Muitas universidades exigem essa avaliacao oficial.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Converta suas notas</h2>
          <p className="text-gray-600">Use o <Link href="/conversor-nota" className="text-emerald-600 hover:underline">Conversor de Notas</Link> do NotaFacil para converter instantaneamente entre os sistemas brasileiro (0-10, 0-100), americano (A-F) e conceito. Gratuito e sem cadastro.</p>
        </article>
        <MultiAd />
        <div className="mt-8 flex justify-between">
          <Link href="/blog/coeficiente-rendimento-o-que-e" className="text-emerald-600 hover:underline text-sm">&larr; Anterior: CR/CRA</Link>
          <Link href="/blog/como-passar-na-prova-final" className="text-emerald-600 hover:underline text-sm">Proximo: Prova Final &rarr;</Link>
        </div>
      </div>
    </>
  );
}
