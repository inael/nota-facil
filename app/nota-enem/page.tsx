"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const areas = [
  { id: "linguagens", label: "Linguagens e Codigos" },
  { id: "humanas", label: "Ciencias Humanas" },
  { id: "natureza", label: "Ciencias da Natureza" },
  { id: "matematica", label: "Matematica" },
  { id: "redacao", label: "Redacao" },
];

const cursos = [
  { nome: "Medicina", pesos: [1, 1, 3, 3, 2] },
  { nome: "Engenharia", pesos: [1, 1, 2, 4, 2] },
  { nome: "Direito", pesos: [3, 3, 1, 1, 2] },
  { nome: "Administracao", pesos: [2, 2, 1, 2, 3] },
  { nome: "Pedagogia", pesos: [3, 2, 1, 1, 3] },
  { nome: "Psicologia", pesos: [2, 3, 2, 1, 2] },
];

export default function NotaEnem() {
  const [notas, setNotas] = useState<Record<string, number>>({ linguagens: 0, humanas: 0, natureza: 0, matematica: 0, redacao: 0 });
  const [calculado, setCalculado] = useState(false);

  const update = (id: string, val: string) => setNotas({ ...notas, [id]: parseFloat(val) || 0 });

  const mediaSimples = () => {
    const vals = Object.values(notas);
    return Math.round(vals.reduce((s, v) => s + v, 0) / vals.length * 100) / 100;
  };

  const mediaCurso = (pesos: number[]) => {
    const vals = areas.map((a) => notas[a.id]);
    const totalPeso = pesos.reduce((s, p) => s + p, 0);
    const media = vals.reduce((s, v, i) => s + v * pesos[i], 0) / totalPeso;
    return Math.round(media * 100) / 100;
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Simulador de Nota ENEM", url: "https://nota.itbooster.com.br/nota-enem",
        applicationCategory: "EducationalApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Nota ENEM</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Simulador de Nota do ENEM Online</h1>
        <p className="text-gray-500 mb-6">Insira suas notas por area e veja a media simples e ponderada para cursos populares do SISU.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          {areas.map((a) => (
            <div key={a.id} className="flex items-center gap-3">
              <label className="flex-1 text-sm font-medium">{a.label}</label>
              <input type="number" value={notas[a.id] || ""} onChange={(e) => update(a.id, e.target.value)} className="w-28 border rounded-lg px-3 py-2 text-sm" min={0} max={1000} />
            </div>
          ))}
          <button onClick={() => setCalculado(true)} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Calcular Notas
          </button>
          {calculado && (
            <div className="space-y-4">
              <div className="text-center p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="text-3xl font-bold text-emerald-700">{mediaSimples()}</div>
                <div className="text-sm text-gray-500">Media Simples (todas as areas com peso igual)</div>
              </div>
              <h3 className="font-bold text-sm">Media Ponderada por Curso (SISU)</h3>
              <div className="grid grid-cols-2 gap-2">
                {cursos.map((c) => (
                  <div key={c.nome} className="text-center p-3 bg-gray-50 border rounded-lg">
                    <div className="text-xl font-bold">{mediaCurso(c.pesos)}</div>
                    <div className="text-xs text-gray-500">{c.nome}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400">* Pesos sao estimativas baseadas em universidades federais populares. Os pesos reais variam por instituicao e curso.</p>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Como funciona a nota do ENEM?</h2>
          <p>O Exame Nacional do Ensino Medio (ENEM) avalia o desempenho dos estudantes em cinco areas: Linguagens e Codigos, Ciencias Humanas, Ciencias da Natureza, Matematica e Redacao. As notas das provas objetivas sao calculadas pela Teoria de Resposta ao Item (TRI), que considera nao apenas o numero de acertos, mas tambem a consistencia das respostas.</p>
          <p>No SISU, cada universidade define pesos diferentes para cada area, dependendo do curso. Cursos de Medicina geralmente dao mais peso a Ciencias da Natureza e Matematica, enquanto Direito valoriza Linguagens e Humanas. Por isso, a mesma nota do ENEM pode resultar em medias ponderadas muito diferentes dependendo do curso escolhido.</p>
          <p>A Redacao e avaliada por dois corretores independentes em cinco competencias, valendo de 0 a 200 pontos cada, totalizando ate 1000 pontos. E a unica prova que pode atingir nota zero (fuga ao tema, copia do texto motivador, ou texto com menos de 7 linhas).</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/media-ponderada" className="text-emerald-600 hover:underline">Calculadora de Media Ponderada</Link></li>
            <li><Link href="/conversor-nota" className="text-emerald-600 hover:underline">Conversor de Notas</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
