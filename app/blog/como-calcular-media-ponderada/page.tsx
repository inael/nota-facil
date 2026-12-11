import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function Artigo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: "Como Calcular Media Ponderada: Guia Completo", datePublished: "2026-12-01", author: { "@type": "Organization", name: "NotaFacil" } }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <Link href="/blog" className="hover:text-emerald-600">Blog</Link> &gt; <span className="text-gray-700">Media Ponderada</span></nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">01/12/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Como Calcular Media Ponderada: Guia Completo para Estudantes</h1>
          <p className="text-gray-600">A media ponderada e um dos calculos mais importantes na vida academica de qualquer estudante brasileiro. Diferente da media simples, ela atribui pesos diferentes a cada nota, refletindo a importancia relativa de cada avaliacao. Neste guia completo, vamos explicar passo a passo como calcular, com exemplos praticos do dia a dia.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">O que e media ponderada?</h2>
          <p className="text-gray-600">A media ponderada e uma medida estatistica que leva em consideracao a importancia relativa de cada valor. Em termos academicos, isso significa que disciplinas com mais creditos ou avaliacoes com maior peso contribuem mais para o resultado final. A formula matematica e: MP = (N1 x P1 + N2 x P2 + ... + Nn x Pn) / (P1 + P2 + ... + Pn), onde N e a nota e P e o peso correspondente.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Exemplo pratico: media do semestre</h2>
          <p className="text-gray-600">Imagine que voce cursou tres disciplinas no semestre: Calculo I (nota 7, peso 6 creditos), Fisica I (nota 8, peso 4 creditos) e Portugues (nota 9, peso 2 creditos). A media ponderada seria: (7x6 + 8x4 + 9x2) / (6+4+2) = (42 + 32 + 18) / 12 = 92 / 12 = 7,67. Note que Calculo, com mais creditos, tem maior impacto no resultado.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Diferenca entre media simples e ponderada</h2>
          <p className="text-gray-600">Na media simples, todas as notas tem o mesmo valor: (7 + 8 + 9) / 3 = 8,0. Na ponderada, o resultado e 7,67 porque Calculo (nota mais baixa) tem o maior peso. Essa diferenca mostra por que e estrategico ter bom desempenho nas materias com mais creditos: elas puxam mais a media para cima ou para baixo.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Onde a media ponderada e usada?</h2>
          <p className="text-gray-600">A media ponderada e amplamente utilizada em universidades brasileiras para calcular o Coeficiente de Rendimento (CR/CRA), onde o peso de cada disciplina e determinado pela carga horaria ou creditos. Tambem e usada no SISU, onde cada universidade define pesos diferentes para as areas do ENEM. Concursos publicos frequentemente aplicam pesos diferentes para provas de conhecimentos especificos versus gerais. Ate no ensino medio, professores podem atribuir pesos diferentes para provas, trabalhos e participacao.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Erros comuns ao calcular</h2>
          <p className="text-gray-600">O erro mais frequente e dividir pela quantidade de notas em vez de dividir pela soma dos pesos. Outro erro comum e confundir peso com nota: o peso e a importancia da avaliacao, nao a nota obtida. Tambem e importante verificar se os pesos estao na mesma escala (todos em creditos, ou todos em percentual).</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Calcule sua media agora</h2>
          <p className="text-gray-600">Use a <Link href="/media-ponderada" className="text-emerald-600 hover:underline">Calculadora de Media Ponderada</Link> do NotaFacil para calcular instantaneamente. Basta adicionar suas materias, notas e pesos. Gratuita, sem cadastro, direto no navegador.</p>
        
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://calcula-facil-ckd.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-emerald-600 hover:underline transition-colors">
              CalculaFacil <span className="text-gray-400">- Calculadoras financeiras</span>
            </a>
            <a href="https://data-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-emerald-600 hover:underline transition-colors">
              DataFacil <span className="text-gray-400">- Calculadoras de datas</span>
            </a>
            <a href="https://texto-facil-9h3.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-emerald-600 hover:underline transition-colors">
              TextoFacil <span className="text-gray-400">- Ferramentas de texto</span>
            </a>
          </div>
        </div>
      </article>
        <MultiAd />
        <div className="mt-8"><Link href="/blog/nota-enem-como-funciona-tri" className="text-emerald-600 hover:underline text-sm">Proximo: Nota do ENEM e TRI &rarr;</Link></div>
      </div>
    </>
  );
}
