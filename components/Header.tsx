"use client";
import { useState } from "react";
import Link from "next/link";

const tools = [
  { href: "/media-ponderada", label: "Media Ponderada" },
  { href: "/media-aritmetica", label: "Media Aritmetica" },
  { href: "/nota-enem", label: "Nota ENEM" },
  { href: "/coeficiente-rendimento", label: "CR/CRA" },
  { href: "/conversor-nota", label: "Conversor de Notas" },
  { href: "/simulador-aprovacao", label: "Simulador Aprovacao" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-emerald-600 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">NotaFacil</Link>
        <nav className="hidden md:flex gap-4 text-sm">
          {tools.map((t) => <Link key={t.href} href={t.href} className="hover:text-emerald-200 transition-colors">{t.label}</Link>)}
          <Link href="/blog" className="hover:text-emerald-200 transition-colors">Blog</Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-1" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden bg-emerald-700 px-4 pb-3 flex flex-col gap-2 text-sm">
          {tools.map((t) => <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="hover:text-emerald-200">{t.label}</Link>)}
          <Link href="/blog" onClick={() => setOpen(false)} className="hover:text-emerald-200">Blog</Link>
        </nav>
      )}
    </header>
  );
}
