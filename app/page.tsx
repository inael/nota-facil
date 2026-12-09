import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const tools = [
  { href: "/media-ponderada", title: "Media Ponderada", desc: "Calcule a media ponderada das suas notas com pesos diferentes para cada materia.", icon: "📊" },
  { href: "/media-aritmetica", title: "Media Aritmetica", desc: "Calcule a media simples, maior, menor nota e desvio padrao das suas notas.", icon: "📈" },
  { href: "/nota-enem", title: "Simulador Nota ENEM", desc: "Simule sua nota do ENEM e veja a media para cursos populares via SISU.", icon: "🎓" },
  { href: "/coeficiente-rendimento", title: "CR / CRA", desc: "Calcule seu Coeficiente de Rendimento Academico com notas e creditos.", icon: "📋" },
  { href: "/conversor-nota", title: "Conversor de Notas", desc: "Converta notas entre sistemas: 0-10, 0-100, A-F americano, conceito BR.", icon: "🔄" },
  { href: "/simulador-aprovacao", title: "Simulador de Aprovacao", desc: "Descubra quanto precisa tirar na prova final para ser aprovado.", icon: "✅" },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "O NotaFacil e gratuito?", acceptedAnswer: { "@type": "Answer", text: "Sim, todas as calculadoras sao 100% gratuitas, sem cadastro e sem limite de uso." } },
          { "@type": "Question", name: "Meus dados sao seguros?", acceptedAnswer: { "@type": "Answer", text: "Todo processamento acontece no seu navegador. Nenhum dado e enviado para servidores." } },
          { "@type": "Question", name: "O NotaFacil funciona no celular?", acceptedAnswer: { "@type": "Answer", text: "Sim, o site e totalmente responsivo e funciona em qualquer dispositivo." } },
        ],
      }) }} />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">Calculadoras Academicas <span className="text-emerald-600">Online e Gratis</span></h1>
          <p className="text-gray-500 text-lg">Calcule medias, simule notas do ENEM, CR/CRA e muito mais. Sem cadastro, sem instalacao.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md hover:border-emerald-300 transition-all group">
              <div className="text-3xl mb-3">{t.icon}</div>
              <h2 className="text-lg font-bold group-hover:text-emerald-600 transition-colors">{t.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{t.desc}</p>
            </Link>
          ))}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">Sobre o NotaFacil</h2>
          <p>O NotaFacil e uma plataforma gratuita de calculadoras academicas desenvolvida para estudantes brasileiros do ensino medio, graduacao e pos-graduacao. Nossas ferramentas ajudam a calcular medias ponderadas, simular notas do ENEM, acompanhar o Coeficiente de Rendimento (CR/CRA) e planejar aprovacoes em provas finais.</p>
          <p>Todas as calculadoras funcionam 100% no seu navegador, sem enviar dados para servidores. Nao exigimos cadastro, login ou instalacao. Basta acessar, inserir suas notas e obter o resultado instantaneamente.</p>
        </section>
      </div>
    </>
  );
}
