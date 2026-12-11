import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function Artigo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: "CR/CRA: O Que E e Como Calcular", datePublished: "2026-11-25", author: { "@type": "Organization", name: "NotaFacil" } }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <Link href="/blog" className="hover:text-emerald-600">Blog</Link> &gt; <span className="text-gray-700">CR/CRA</span></nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">25/11/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">CR/CRA: O Que E, Como Calcular e Por Que Importa</h1>
          <p className="text-gray-600">O Coeficiente de Rendimento Academico, conhecido como CR ou CRA, e o principal indicador de desempenho de um aluno na universidade. Ele acompanha voce durante toda a graduacao e pode influenciar desde a escolha de horarios ate oportunidades de intercambio e pos-graduacao. Vamos entender tudo sobre ele.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Definicao e formula</h2>
          <p className="text-gray-600">O CR e uma media ponderada de todas as notas obtidas durante a graduacao, onde o peso de cada disciplina e dado pela sua carga horaria ou numero de creditos. A formula e: CR = Soma(Nota x Creditos) / Soma(Creditos). Uma disciplina de 6 creditos com nota 8 contribui mais para o CR do que uma de 2 creditos com nota 10.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">CR vs CRA: qual a diferenca?</h2>
          <p className="text-gray-600">Em muitas universidades, CR e CRA sao sinonimos. Em outras, o CR e o coeficiente do semestre atual, enquanto o CRA e o acumulado de toda a graduacao. Ha universidades que diferenciam o CRA incluindo um fator de normalizacao que considera a media da turma, bonificando alunos em turmas com notas mais baixas. Consulte o regimento da sua instituicao para saber qual formula e utilizada.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Para que serve o CR?</h2>
          <p className="text-gray-600">O CR e usado para diversos fins na vida universitaria. Prioridade de matricula: em disciplinas disputadas, alunos com CR mais alto tem preferencia. Bolsas: programas de iniciacao cientifica, monitoria e extensao frequentemente exigem CR minimo. Intercambio: universidades parceiras no exterior usam o CR como criterio de selecao. Pos-graduacao: muitos programas de mestrado e doutorado consideram o CR da graduacao. Concursos: alguns concursos publicos usam o CR como criterio de desempate para recem-formados.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Estrategias para melhorar o CR</h2>
          <p className="text-gray-600">Primeira estrategia: priorize as disciplinas com mais creditos, pois elas tem maior impacto. Segunda: evite trancar disciplinas em que voce ja tem nota boa, pois a nota so conta se voce concluir. Terceira: cuidado com reprovacoes, especialmente em disciplinas pesadas, pois a nota zero com muitos creditos derruba drasticamente o CR. Quarta: se sua universidade permite refazer disciplinas para melhorar nota, considere refazer aquelas com muitos creditos e nota baixa.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">Calcule agora</h2>
          <p className="text-gray-600">Use a <Link href="/coeficiente-rendimento" className="text-emerald-600 hover:underline">Calculadora de CR/CRA</Link> do NotaFacil. Adicione suas disciplinas com notas e creditos e veja seu coeficiente instantaneamente. Gratuito e sem cadastro.</p>
        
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
        <div className="mt-8 flex justify-between">
          <Link href="/blog/nota-enem-como-funciona-tri" className="text-emerald-600 hover:underline text-sm">&larr; Anterior: TRI do ENEM</Link>
          <Link href="/blog/sistemas-notas-brasil-eua" className="text-emerald-600 hover:underline text-sm">Proximo: Brasil vs EUA &rarr;</Link>
        </div>
      </div>
    </>
  );
}
