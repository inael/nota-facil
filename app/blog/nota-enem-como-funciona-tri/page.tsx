import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function Artigo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: "Nota do ENEM: Como Funciona a TRI", datePublished: "2026-11-28", author: { "@type": "Organization", name: "NotaFacil" } }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <Link href="/blog" className="hover:text-emerald-600">Blog</Link> &gt; <span className="text-gray-700">Nota ENEM e TRI</span></nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">28/11/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Nota do ENEM: Como Funciona a Teoria de Resposta ao Item (TRI)</h1>
          <p className="text-gray-600">Voce ja se perguntou por que dois candidatos com o mesmo numero de acertos no ENEM podem ter notas diferentes? A resposta esta na Teoria de Resposta ao Item, a TRI. Neste artigo, explicamos de forma acessivel como esse metodo funciona e por que ele e mais justo que a simples contagem de acertos.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">O que e a TRI?</h2>
          <p className="text-gray-600">A Teoria de Resposta ao Item e um modelo matematico-estatistico que avalia o desempenho do candidato com base na coerencia das suas respostas, nao apenas no numero total de acertos. Cada questao do ENEM tem tres parametros calibrados: a discriminacao (capacidade de diferenciar alunos), a dificuldade (nivel de conhecimento necessario) e a probabilidade de acerto ao acaso (chute).</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Por que acertos iguais dao notas diferentes?</h2>
          <p className="text-gray-600">A TRI analisa o padrao de respostas. Se um candidato acerta questoes dificeis mas erra faceis, o modelo interpreta que houve chute nas dificeis, e penaliza a nota. Ja um candidato que acerta as faceis e medias de forma consistente, mesmo errando as muito dificeis, demonstra um padrao coerente de conhecimento e recebe uma nota proporcionalmente melhor. Isso torna o exame mais justo porque combate o chute e valoriza o conhecimento real.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">As 5 provas do ENEM</h2>
          <p className="text-gray-600">O ENEM e composto por quatro provas objetivas de 45 questoes cada (Linguagens, Humanas, Natureza e Matematica) mais a Redacao. As provas objetivas usam a TRI e geralmente resultam em notas entre 300 e 800 pontos. A Redacao, corrigida por dois avaliadores humanos, vai de 0 a 1000 pontos e nao usa TRI.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Como as universidades usam a nota do ENEM?</h2>
          <p className="text-gray-600">No SISU, cada curso em cada universidade define pesos diferentes para as cinco provas. Cursos de Medicina costumam dar peso maior para Ciencias da Natureza e Matematica. Direito valoriza Linguagens e Humanas. Engenharia prioriza Matematica. Essa ponderacao e feita atraves da media ponderada das notas, o que significa que a mesma nota pode ser competitiva para um curso e insuficiente para outro na mesma universidade.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Dicas para maximizar sua nota com a TRI</h2>
          <p className="text-gray-600">Primeira regra: nao chute indiscriminadamente. A TRI detecta padroes incoerentes. Segunda: resolva primeiro as questoes que voce domina, garantindo acertos consistentes. Terceira: nas questoes que voce nao sabe, tente eliminar alternativas antes de marcar. Quarta: nao deixe questoes em branco, pois em branco vale zero enquanto uma resposta tem chance de acerto. A estrategia ideal e mostrar ao modelo que voce tem conhecimento solido nas questoes compativeis com seu nivel.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Simule sua nota</h2>
          <p className="text-gray-600">Use o <Link href="/nota-enem" className="text-emerald-600 hover:underline">Simulador de Nota do ENEM</Link> do NotaFacil para estimar sua media simples e ponderada para diferentes cursos. Gratuito e sem cadastro.</p>
        </article>
        <MultiAd />
        <div className="mt-8 flex justify-between">
          <Link href="/blog/como-calcular-media-ponderada" className="text-emerald-600 hover:underline text-sm">&larr; Anterior: Media Ponderada</Link>
          <Link href="/blog/coeficiente-rendimento-o-que-e" className="text-emerald-600 hover:underline text-sm">Proximo: CR/CRA &rarr;</Link>
        </div>
      </div>
    </>
  );
}
