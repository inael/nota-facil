import Link from "next/link";

const sites = [
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
  { name: 'JogosFacil', url: 'https://jogos.itbooster.com.br' },
  { name: 'DescontoFacil', url: 'https://desconto.itbooster.com.br' },
  { name: 'MapaFacil', url: 'https://mapa.itbooster.com.br' },
  { name: 'TimerFacil', url: 'https://timer.itbooster.com.br' },
  { name: 'AudioFacil', url: 'https://audio.itbooster.com.br' },
  { name: 'CurriculoFacil', url: 'https://curriculo.itbooster.com.br' },
  { name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' },
  { name: 'GeradorFacil', url: 'https://gerador.itbooster.com.br' },
  { name: 'ImagemFacil', url: 'https://imagem.itbooster.com.br' },
  { name: 'LegendaFacil', url: 'https://legenda.itbooster.com.br' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        <div>
          <h3 className="text-gray-900 font-bold text-base mb-3">NotaFacil</h3>
          <p className="text-gray-500 leading-relaxed">Calculadoras academicas online e gratuitas para estudantes brasileiros. Sem cadastro, sem instalacao.</p>
        </div>
        <div>
          <h3 className="text-gray-900 font-bold text-base mb-3">Ferramentas</h3>
          <ul className="space-y-2">
            <li><Link href="/media-ponderada" className="text-gray-500 hover:text-amber-600 transition-colors">Media Ponderada</Link></li>
            <li><Link href="/media-aritmetica" className="text-gray-500 hover:text-amber-600 transition-colors">Media Aritmetica</Link></li>
            <li><Link href="/nota-enem" className="text-gray-500 hover:text-amber-600 transition-colors">Nota ENEM</Link></li>
            <li><Link href="/coeficiente-rendimento" className="text-gray-500 hover:text-amber-600 transition-colors">CR/CRA</Link></li>
            <li><Link href="/conversor-nota" className="text-gray-500 hover:text-amber-600 transition-colors">Conversor de Notas</Link></li>
            <li><Link href="/simulador-aprovacao" className="text-gray-500 hover:text-amber-600 transition-colors">Simulador Aprovacao</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-900 font-bold text-base mb-3">Institucional</h3>
          <ul className="space-y-2">
            <li><Link href="/sobre" className="text-gray-500 hover:text-amber-600 transition-colors">Sobre</Link></li>
            <li><Link href="/blog" className="text-gray-500 hover:text-amber-600 transition-colors">Blog</Link></li>
            <li><Link href="/privacidade" className="text-gray-500 hover:text-amber-600 transition-colors">Privacidade</Link></li>
            <li><Link href="/termos" className="text-gray-500 hover:text-amber-600 transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h3 className="text-gray-900 font-bold text-sm mb-4">Ferramentas Gratuitas</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {sites.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-600 transition-colors">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 text-center py-6 text-xs text-gray-400">
        &copy; {new Date().getFullYear()} NotaFacil. Todas as calculadoras funcionam no seu navegador.
      </div>
    </footer>
  );
}
