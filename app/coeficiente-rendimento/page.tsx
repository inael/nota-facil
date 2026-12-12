"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

interface Disc { nome: string; nota: number; creditos: number }

export default function CoeficienteRendimento() {
  const [discs, setDiscs] = useState<Disc[]>([
    { nome: "Disciplina 1", nota: 0, creditos: 4 },
    { nome: "Disciplina 2", nota: 0, creditos: 4 },
    { nome: "Disciplina 3", nota: 0, creditos: 2 },
  ]);
  const [result, setResult] = useState<number | null>(null);

  const add = () => setDiscs([...discs, { nome: `Disciplina ${discs.length + 1}`, nota: 0, creditos: 4 }]);
  const remove = (i: number) => setDiscs(discs.filter((_, idx) => idx !== i));
  const update = (i: number, key: keyof Disc, val: string) => {
    const c = [...discs];
    if (key === "nome") c[i] = { ...c[i], nome: val };
    else c[i] = { ...c[i], [key]: parseFloat(val) || 0 };
    setDiscs(c);
  };

  const calc = () => {
    const totalCred = discs.reduce((s, d) => s + d.creditos, 0);
    if (totalCred === 0) return;
    const cr = discs.reduce((s, d) => s + d.nota * d.creditos, 0) / totalCred;
    setResult(Math.round(cr * 1000) / 1000);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Calculadora de CR/CRA", url: "https://nota.itbooster.com.br/coeficiente-rendimento",
        applicationCategory: "EducationalApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">CR / CRA</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Calculadora de CR / CRA Online</h1>
        <p className="text-gray-500 mb-6">Calcule seu Coeficiente de Rendimento Academico adicionando disciplinas com nota e creditos.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-3">
          <div className="grid grid-cols-[1fr_80px_80px_32px] gap-2 text-xs font-bold text-gray-500 px-1">
            <span>Disciplina</span><span>Nota</span><span>Creditos</span><span></span>
          </div>
          {discs.map((d, i) => (
            <div key={i} className="grid grid-cols-[1fr_80px_80px_32px] gap-2 items-center">
              <input value={d.nome} onChange={(e) => update(i, "nome", e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="number" value={d.nota || ""} onChange={(e) => update(i, "nota", e.target.value)} className="border rounded-lg px-3 py-2 text-sm" min={0} max={10} step={0.1} />
              <input type="number" value={d.creditos || ""} onChange={(e) => update(i, "creditos", e.target.value)} className="border rounded-lg px-3 py-2 text-sm" min={1} max={20} />
              {discs.length > 1 && <button onClick={() => remove(i)} className="text-red-400 hover:text-red-600 text-lg">&times;</button>}
            </div>
          ))}
          <button onClick={add} className="text-sm text-emerald-600 hover:underline">+ Adicionar disciplina</button>
          <button onClick={calc} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Calcular CR
          </button>
          {result !== null && (
            <div className="text-center p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <div className="text-3xl font-bold text-emerald-700">{result}</div>
              <div className="text-sm text-gray-500">Coeficiente de Rendimento</div>
              <div className="text-xs text-gray-400 mt-1">Total: {discs.reduce((s, d) => s + d.creditos, 0)} creditos</div>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">O que e o CR/CRA?</h2>
          <p>O Coeficiente de Rendimento Academico (CRA), tambem chamado simplesmente de CR, e um indicador do desempenho do aluno na universidade. Ele e calculado como a media ponderada de todas as notas obtidas pelo aluno, onde o peso de cada disciplina e dado pela sua carga horaria ou numero de creditos.</p>
          <p>O CR e utilizado para diversos fins: classificacao para matricula em disciplinas disputadas, selecao para bolsas de iniciacao cientifica, monitoria, intercambio, e ate mesmo como criterio de desempate em concursos publicos para formados recentes. Em muitas universidades, o CR tambem influencia a prioridade na escolha de horarios.</p>
          <p>A formula e: CR = Soma(Nota x Creditos) / Soma(Creditos). Quanto mais creditos uma disciplina tem, maior seu impacto no CR final. Por isso, e estrategico ter bom desempenho nas disciplinas com mais creditos.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/media-ponderada" className="text-emerald-600 hover:underline">Calculadora de Media Ponderada</Link></li>
            <li><Link href="/simulador-aprovacao" className="text-emerald-600 hover:underline">Simulador de Aprovacao</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
