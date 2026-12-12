import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function Sobre() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Sobre</span></nav>
      <h1 className="text-3xl font-bold mb-6">Sobre o NotaFacil</h1>
      <div className="prose max-w-none text-gray-600 space-y-4">
        <p>O NotaFacil e uma plataforma gratuita de calculadoras academicas criada para ajudar estudantes brasileiros do ensino medio a pos-graduacao. Desenvolvido por profissionais de tecnologia, o site oferece ferramentas praticas para o dia a dia escolar e universitario.</p>
        <h2 className="text-xl font-bold text-gray-900">Nossas Ferramentas</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><Link href="/media-ponderada" className="text-emerald-600 hover:underline">Calculadora de Media Ponderada</Link></li>
          <li><Link href="/media-aritmetica" className="text-emerald-600 hover:underline">Calculadora de Media Aritmetica</Link></li>
          <li><Link href="/nota-enem" className="text-emerald-600 hover:underline">Simulador de Nota ENEM</Link></li>
          <li><Link href="/coeficiente-rendimento" className="text-emerald-600 hover:underline">Calculadora de CR/CRA</Link></li>
          <li><Link href="/conversor-nota" className="text-emerald-600 hover:underline">Conversor de Notas</Link></li>
          <li><Link href="/simulador-aprovacao" className="text-emerald-600 hover:underline">Simulador de Aprovacao</Link></li>
        </ul>
        <h2 className="text-xl font-bold text-gray-900">Privacidade</h2>
        <p>Todas as calculadoras funcionam 100% no navegador. Nenhum dado e enviado para servidores ou armazenado.</p>
        <h2 className="text-xl font-bold text-gray-900">Contato</h2>
        <p>Duvidas ou sugestoes: <span className="text-emerald-600">contato@nota.itbooster.com.br</span></p>
      </div>
      <MultiAd />
    </div>
  );
}
