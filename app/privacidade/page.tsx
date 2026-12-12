import Link from "next/link";

export default function Privacidade() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Privacidade</span></nav>
      <h1 className="text-3xl font-bold mb-6">Politica de Privacidade</h1>
      <div className="prose max-w-none text-gray-600 space-y-4 text-sm">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2 className="text-lg font-bold text-gray-900">1. Coleta de Dados</h2>
        <p>O NotaFacil nao coleta dados pessoais. Todas as calculadoras funcionam no navegador (client-side), sem envio de informacoes para servidores.</p>
        <h2 className="text-lg font-bold text-gray-900">2. Cookies</h2>
        <p>Utilizamos cookies de terceiros para publicidade (Google AdSense) e analise de trafego. Desative cookies nas configuracoes do navegador se desejar.</p>
        <h2 className="text-lg font-bold text-gray-900">3. Google AdSense</h2>
        <p>Exibimos anuncios do Google AdSense que podem usar cookies para personalizacao. Desative em ads.google.com/settings.</p>
        <h2 className="text-lg font-bold text-gray-900">4. Dados Calculados</h2>
        <p>As notas e medias calculadas existem apenas no seu navegador durante a sessao. Nada e armazenado ou transmitido.</p>
        <h2 className="text-lg font-bold text-gray-900">5. LGPD</h2>
        <p>Em conformidade com a Lei 13.709/2018, nao realizamos tratamento de dados pessoais. Contato: <span className="text-emerald-600">contato@nota.itbooster.com.br</span>.</p>
      </div>
    </div>
  );
}
