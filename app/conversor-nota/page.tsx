"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

type Sistema = "br10" | "br100" | "us" | "conceito";

const labels: Record<Sistema, string> = { br10: "Brasil (0-10)", br100: "Brasil (0-100)", us: "EUA (A-F)", conceito: "Conceito (A-E)" };

function toBase(sistema: Sistema, val: string): number | null {
  if (sistema === "br10") { const n = parseFloat(val); return isNaN(n) ? null : Math.min(10, Math.max(0, n)); }
  if (sistema === "br100") { const n = parseFloat(val); return isNaN(n) ? null : Math.min(10, Math.max(0, n / 10)); }
  if (sistema === "us") {
    const map: Record<string, number> = { "A+": 10, A: 9.5, "A-": 9, "B+": 8.5, B: 8, "B-": 7.5, "C+": 7, C: 6.5, "C-": 6, "D+": 5.5, D: 5, "D-": 4.5, F: 2 };
    return map[val.toUpperCase()] ?? null;
  }
  if (sistema === "conceito") {
    const map: Record<string, number> = { A: 9.5, B: 7.5, C: 5.5, D: 3.5, E: 1.5 };
    return map[val.toUpperCase()] ?? null;
  }
  return null;
}

function fromBase(base: number): { br10: string; br100: string; us: string; conceito: string } {
  const br10 = Math.round(base * 10) / 10;
  const br100 = Math.round(base * 10);
  let us = "F";
  if (base >= 9.5) us = "A"; else if (base >= 9) us = "A-"; else if (base >= 8.5) us = "B+";
  else if (base >= 8) us = "B"; else if (base >= 7.5) us = "B-"; else if (base >= 7) us = "C+";
  else if (base >= 6.5) us = "C"; else if (base >= 6) us = "C-"; else if (base >= 5.5) us = "D+";
  else if (base >= 5) us = "D"; else if (base >= 4.5) us = "D-";
  let conceito = "E";
  if (base >= 9) conceito = "A"; else if (base >= 7) conceito = "B";
  else if (base >= 5) conceito = "C"; else if (base >= 3) conceito = "D";
  return { br10: String(br10), br100: String(br100), us, conceito };
}

export default function ConversorNota() {
  const [sistema, setSistema] = useState<Sistema>("br10");
  const [valor, setValor] = useState("");
  const [results, setResults] = useState<ReturnType<typeof fromBase> | null>(null);

  const convert = () => {
    const base = toBase(sistema, valor);
    if (base === null) return;
    setResults(fromBase(base));
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Conversor de Notas", url: "https://nota.itbooster.com.br/conversor-nota",
        applicationCategory: "EducationalApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Conversor de Notas</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Conversor de Notas Online</h1>
        <p className="text-gray-500 mb-6">Converta notas entre os sistemas brasileiro (0-10, 0-100), americano (A-F) e conceito (A-E).</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Sistema de origem</label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(labels) as Sistema[]).map((s) => (
                <button key={s} onClick={() => { setSistema(s); setValor(""); setResults(null); }} className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${sistema === s ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  {labels[s]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nota ({labels[sistema]})</label>
            <input value={valor} onChange={(e) => setValor(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder={sistema === "br10" ? "Ex: 7.5" : sistema === "br100" ? "Ex: 75" : sistema === "us" ? "Ex: B+" : "Ex: B"} />
          </div>
          <button onClick={convert} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Converter
          </button>
          {results && (
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(labels) as Sistema[]).map((s) => (
                <div key={s} className={`text-center p-3 rounded-lg border ${s === sistema ? "bg-emerald-50 border-emerald-200" : "bg-gray-50"}`}>
                  <div className="text-2xl font-bold">{results[s]}</div>
                  <div className="text-xs text-gray-500">{labels[s]}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Sobre os sistemas de notas</h2>
          <p>No Brasil, o sistema mais comum e a escala de 0 a 10, com aprovacao geralmente a partir de 5, 6 ou 7, dependendo da instituicao. Algumas universidades usam a escala de 0 a 100, especialmente em provas de concurso e vestibulares.</p>
          <p>O sistema americano utiliza letras de A a F, onde A representa excelencia e F reprovacao. Variantes com + e - refinam a avaliacao. Esse sistema e importante para estudantes brasileiros que buscam intercambio ou pos-graduacao no exterior, pois universidades americanas exigem o GPA (Grade Point Average) calculado com base nessas letras.</p>
          <p>O sistema de conceitos (A a E) e usado em algumas universidades federais brasileiras e em programas de pos-graduacao da CAPES. Cada conceito corresponde a uma faixa de desempenho, sendo A (excelente) a E (insuficiente).</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/nota-enem" className="text-emerald-600 hover:underline">Simulador Nota ENEM</Link></li>
            <li><Link href="/coeficiente-rendimento" className="text-emerald-600 hover:underline">Calculadora de CR/CRA</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
