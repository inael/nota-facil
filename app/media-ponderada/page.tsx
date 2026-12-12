"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

interface Item { nome: string; nota: number; peso: number }

export default function MediaPonderada() {
  const [items, setItems] = useState<Item[]>([
    { nome: "Materia 1", nota: 0, peso: 1 },
    { nome: "Materia 2", nota: 0, peso: 1 },
  ]);
  const [result, setResult] = useState<number | null>(null);

  const add = () => setItems([...items, { nome: `Materia ${items.length + 1}`, nota: 0, peso: 1 }]);
  const remove = (i: number) => setItems(items.filter((_, idx) => idx !== i));
  const update = (i: number, key: keyof Item, val: string) => {
    const copy = [...items];
    if (key === "nome") copy[i] = { ...copy[i], nome: val };
    else copy[i] = { ...copy[i], [key]: parseFloat(val) || 0 };
    setItems(copy);
  };

  const calc = () => {
    const totalPeso = items.reduce((s, i) => s + i.peso, 0);
    if (totalPeso === 0) return;
    const media = items.reduce((s, i) => s + i.nota * i.peso, 0) / totalPeso;
    setResult(Math.round(media * 100) / 100);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Calculadora de Media Ponderada", url: "https://nota.itbooster.com.br/media-ponderada",
        applicationCategory: "EducationalApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Media Ponderada</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Calculadora de Media Ponderada Online</h1>
        <p className="text-gray-500 mb-6">Adicione suas materias, notas e pesos para calcular a media ponderada automaticamente.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-3">
          {items.map((item, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input value={item.nome} onChange={(e) => update(i, "nome", e.target.value)} className="flex-1 border rounded-lg px-3 py-2 text-sm" placeholder="Materia" />
              <input type="number" value={item.nota || ""} onChange={(e) => update(i, "nota", e.target.value)} className="w-20 border rounded-lg px-3 py-2 text-sm" placeholder="Nota" min={0} max={10} step={0.1} />
              <input type="number" value={item.peso || ""} onChange={(e) => update(i, "peso", e.target.value)} className="w-20 border rounded-lg px-3 py-2 text-sm" placeholder="Peso" min={0} step={0.5} />
              {items.length > 1 && <button onClick={() => remove(i)} className="text-red-400 hover:text-red-600 text-lg">&times;</button>}
            </div>
          ))}
          <button onClick={add} className="text-sm text-emerald-600 hover:underline">+ Adicionar materia</button>
          <button onClick={calc} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors">
            Calcular Media
          </button>
          {result !== null && (
            <div className={`text-center p-4 rounded-lg ${result >= 7 ? "bg-green-50 border-green-200" : result >= 5 ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200"} border`}>
              <div className="text-3xl font-bold">{result}</div>
              <div className="text-sm mt-1">
                {result >= 7 ? "Aprovado! Parabens!" : result >= 5 ? "Recuperacao - precisa da prova final" : "Reprovado"}
              </div>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">O que e media ponderada?</h2>
          <p>A media ponderada e um calculo onde cada valor tem um peso diferente, refletindo sua importancia relativa. Diferente da media aritmetica simples, onde todas as notas tem o mesmo valor, a media ponderada multiplica cada nota pelo seu respectivo peso antes de somar e dividir pelo total de pesos.</p>
          <p>Esse tipo de calculo e amplamente utilizado em universidades brasileiras, onde disciplinas com mais creditos (horas-aula) tem maior peso no calculo do rendimento academico. Tambem e comum em vestibulares e concursos que atribuem pesos diferentes para cada area do conhecimento.</p>
          <p>A formula da media ponderada e: MP = (N1 x P1 + N2 x P2 + ... + Nn x Pn) / (P1 + P2 + ... + Pn), onde N e a nota e P e o peso de cada materia.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/media-aritmetica" className="text-emerald-600 hover:underline">Calculadora de Media Aritmetica</Link></li>
            <li><Link href="/coeficiente-rendimento" className="text-emerald-600 hover:underline">Calculadora de CR/CRA</Link></li>
            <li><Link href="/simulador-aprovacao" className="text-emerald-600 hover:underline">Simulador de Aprovacao</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
