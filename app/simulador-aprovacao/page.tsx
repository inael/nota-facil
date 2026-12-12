"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function SimuladorAprovacao() {
  const [mediaAtual, setMediaAtual] = useState<number>(0);
  const [mediaMin, setMediaMin] = useState<number>(5);
  const [pesoProvas, setPesoProvas] = useState<number>(60);
  const [pesoFinal, setPesoFinal] = useState<number>(40);
  const [frequencia, setFrequencia] = useState<number>(80);
  const [result, setResult] = useState<{ notaNecessaria: number; aprovadoFreq: boolean } | null>(null);

  const calc = () => {
    const pP = pesoProvas / 100;
    const pF = pesoFinal / 100;
    const notaNecessaria = pF > 0 ? (mediaMin - mediaAtual * pP) / pF : 0;
    setResult({
      notaNecessaria: Math.round(Math.max(0, notaNecessaria) * 100) / 100,
      aprovadoFreq: frequencia >= 75,
    });
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Simulador de Aprovacao", url: "https://nota.itbooster.com.br/simulador-aprovacao",
        applicationCategory: "EducationalApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Simulador de Aprovacao</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Simulador de Aprovacao Online</h1>
        <p className="text-gray-500 mb-6">Descubra quanto voce precisa tirar na prova final para ser aprovado, considerando nota e frequencia.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Sua media atual</label>
              <input type="number" value={mediaAtual || ""} onChange={(e) => setMediaAtual(parseFloat(e.target.value) || 0)} className="w-full border rounded-lg px-3 py-2 text-sm" min={0} max={10} step={0.1} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Media minima p/ aprovacao</label>
              <input type="number" value={mediaMin || ""} onChange={(e) => setMediaMin(parseFloat(e.target.value) || 0)} className="w-full border rounded-lg px-3 py-2 text-sm" min={0} max={10} step={0.1} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Peso das provas (%)</label>
              <input type="number" value={pesoProvas || ""} onChange={(e) => setPesoProvas(parseFloat(e.target.value) || 0)} className="w-full border rounded-lg px-3 py-2 text-sm" min={0} max={100} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Peso da prova final (%)</label>
              <input type="number" value={pesoFinal || ""} onChange={(e) => setPesoFinal(parseFloat(e.target.value) || 0)} className="w-full border rounded-lg px-3 py-2 text-sm" min={0} max={100} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Sua frequencia atual (%)</label>
            <input type="number" value={frequencia || ""} onChange={(e) => setFrequencia(parseFloat(e.target.value) || 0)} className="w-full border rounded-lg px-3 py-2 text-sm" min={0} max={100} />
          </div>
          <button onClick={calc} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Simular
          </button>
          {result && (
            <div className="space-y-3">
              <div className={`text-center p-4 rounded-lg border ${result.notaNecessaria <= 10 ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200"}`}>
                <div className="text-3xl font-bold">{result.notaNecessaria > 10 ? "Impossivel" : result.notaNecessaria}</div>
                <div className="text-sm text-gray-500">
                  {result.notaNecessaria <= 0 ? "Voce ja esta aprovado por nota!" : result.notaNecessaria <= 10 ? "Nota necessaria na prova final" : "A nota necessaria excede 10. Reprovacao por nota."}
                </div>
              </div>
              <div className={`text-center p-3 rounded-lg border ${result.aprovadoFreq ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
                <div className="text-sm font-bold">{result.aprovadoFreq ? "Frequencia OK (>= 75%)" : "Reprovado por falta (< 75%)"}</div>
                <div className="text-xs text-gray-400">Frequencia atual: {frequencia}%</div>
              </div>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Como funciona a aprovacao na universidade?</h2>
          <p>Na maioria das universidades brasileiras, a aprovacao depende de dois criterios: nota minima e frequencia minima. A nota minima varia entre 5 e 7, dependendo da instituicao. A frequencia minima e quase universalmente de 75% das aulas, conforme a LDB (Lei de Diretrizes e Bases da Educacao Nacional).</p>
          <p>Quando o aluno nao atinge a media para aprovacao direta, muitas universidades oferecem a prova final (ou exame final). Nesse caso, a nota final e calculada combinando a media das provas regulares com a nota da prova final, usando pesos definidos pelo regimento da instituicao. A combinacao mais comum e 60% para a media e 40% para a prova final.</p>
          <p>Atencao: mesmo que voce tire a nota necessaria na prova final, a reprovacao por frequencia (menos de 75% de presenca) nao pode ser revertida. Por isso, nosso simulador tambem verifica se sua frequencia esta dentro do minimo exigido.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/media-ponderada" className="text-emerald-600 hover:underline">Calculadora de Media Ponderada</Link></li>
            <li><Link href="/media-aritmetica" className="text-emerald-600 hover:underline">Calculadora de Media Aritmetica</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
