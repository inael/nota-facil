"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function MediaAritmetica() {
  const [notas, setNotas] = useState<number[]>([0, 0, 0]);
  const [result, setResult] = useState<{ media: number; maior: number; menor: number; dp: number } | null>(null);

  const add = () => setNotas([...notas, 0]);
  const remove = (i: number) => setNotas(notas.filter((_, idx) => idx !== i));
  const update = (i: number, val: string) => { const c = [...notas]; c[i] = parseFloat(val) || 0; setNotas(c); };

  const calc = () => {
    if (notas.length === 0) return;
    const media = notas.reduce((s, n) => s + n, 0) / notas.length;
    const dp = Math.sqrt(notas.reduce((s, n) => s + (n - media) ** 2, 0) / notas.length);
    setResult({
      media: Math.round(media * 100) / 100,
      maior: Math.max(...notas),
      menor: Math.min(...notas),
      dp: Math.round(dp * 100) / 100,
    });
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Calculadora de Media Aritmetica", url: "https://nota.itbooster.com.br/media-aritmetica",
        applicationCategory: "EducationalApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Media Aritmetica</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Calculadora de Media Aritmetica Online</h1>
        <p className="text-gray-500 mb-6">Adicione suas notas e calcule a media simples, maior, menor nota e desvio padrao.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-3">
          {notas.map((n, i) => (
            <div key={i} className="flex gap-2 items-center">
              <span className="text-sm text-gray-500 w-16">Nota {i + 1}</span>
              <input type="number" value={n || ""} onChange={(e) => update(i, e.target.value)} className="flex-1 border rounded-lg px-3 py-2 text-sm" min={0} max={10} step={0.1} />
              {notas.length > 2 && <button onClick={() => remove(i)} className="text-red-400 hover:text-red-600 text-lg">&times;</button>}
            </div>
          ))}
          <button onClick={add} className="text-sm text-emerald-600 hover:underline">+ Adicionar nota</button>
          <button onClick={calc} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Calcular
          </button>
          {result && (
            <div className="grid grid-cols-2 gap-3">
              <div className={`text-center p-3 rounded-lg border ${result.media >= 7 ? "bg-green-50" : result.media >= 5 ? "bg-yellow-50" : "bg-red-50"}`}>
                <div className="text-2xl font-bold">{result.media}</div>
                <div className="text-xs text-gray-500">Media</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gray-50 border">
                <div className="text-2xl font-bold">{result.dp}</div>
                <div className="text-xs text-gray-500">Desvio Padrao</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gray-50 border">
                <div className="text-2xl font-bold text-emerald-600">{result.maior}</div>
                <div className="text-xs text-gray-500">Maior Nota</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gray-50 border">
                <div className="text-2xl font-bold text-red-500">{result.menor}</div>
                <div className="text-xs text-gray-500">Menor Nota</div>
              </div>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Como calcular a media aritmetica?</h2>
          <p>A media aritmetica simples e o calculo mais basico de tendencia central: soma-se todas as notas e divide-se pelo numero total de notas. E utilizada quando todas as avaliacoes tem o mesmo peso no resultado final.</p>
          <p>Alem da media, nossa calculadora mostra o desvio padrao, que indica o quanto suas notas variam em relacao a media. Um desvio padrao baixo significa notas consistentes; um alto indica grande variacao entre as avaliacoes. Tambem exibimos a maior e menor nota para uma visao rapida do seu desempenho.</p>
          <p>A formula e simples: Media = (N1 + N2 + ... + Nn) / n. Para o desvio padrao, calculamos a raiz quadrada da media dos quadrados das diferencas entre cada nota e a media.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/media-ponderada" className="text-emerald-600 hover:underline">Media Ponderada</Link></li>
            <li><Link href="/simulador-aprovacao" className="text-emerald-600 hover:underline">Simulador de Aprovacao</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
