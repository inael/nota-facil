import Link from "next/link";

const sites = [
  { name: 'CalculaFacil', url: 'https://calcula-facil-ckd.pages.dev' },
  { name: 'PDFRapido', url: 'https://pdf-rapido.pages.dev' },
  { name: 'SaudeFacil', url: 'https://saude-facil.pages.dev' },
  { name: 'QRFacil', url: 'https://qr-facil-4qf.pages.dev' },
  { name: 'SenhaSegura', url: 'https://senha-segura.pages.dev' },
  { name: 'ConverteFacil', url: 'https://converte-facil-cso.pages.dev' },
  { name: 'TextoFacil', url: 'https://texto-facil-9h3.pages.dev' },
  { name: 'DataFacil', url: 'https://data-facil.pages.dev' },
  { name: 'ValidaFacil', url: 'https://valida-facil.pages.dev' },
  { name: 'CoresFacil', url: 'https://cores-facil.pages.dev' },
  { name: 'JogosFacil', url: 'https://jogos-facil.pages.dev' },
  { name: 'DescontoFacil', url: 'https://desconto-facil.pages.dev' },
  { name: 'MapaFacil', url: 'https://mapa-facil-bym.pages.dev' },
  { name: 'TimerFacil', url: 'https://timer-facil.pages.dev' },
  { name: 'AudioFacil', url: 'https://audio-facil.pages.dev' },
  { name: 'CurriculoFacil', url: 'https://curriculo-facil-36r.pages.dev' },
  { name: 'SorteioFacil', url: 'https://sorteio-facil.pages.dev' },
  { name: 'GeradorFacil', url: 'https://gerador-facil.pages.dev' },
  { name: 'ImagemFacil', url: 'https://imagem-facil.pages.dev' },
  { name: 'LegendaFacil', url: 'https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-12">
      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-white font-bold mb-3">NotaFacil</h3>
          <p>Calculadoras academicas online e gratuitas para estudantes brasileiros. Sem cadastro, sem instalacao.</p>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">Ferramentas</h3>
          <ul className="space-y-1">
            <li><Link href="/media-ponderada" className="hover:text-emerald-400">Media Ponderada</Link></li>
            <li><Link href="/media-aritmetica" className="hover:text-emerald-400">Media Aritmetica</Link></li>
            <li><Link href="/nota-enem" className="hover:text-emerald-400">Nota ENEM</Link></li>
            <li><Link href="/coeficiente-rendimento" className="hover:text-emerald-400">CR/CRA</Link></li>
            <li><Link href="/conversor-nota" className="hover:text-emerald-400">Conversor de Notas</Link></li>
            <li><Link href="/simulador-aprovacao" className="hover:text-emerald-400">Simulador Aprovacao</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">Institucional</h3>
          <ul className="space-y-1">
            <li><Link href="/sobre" className="hover:text-emerald-400">Sobre</Link></li>
            <li><Link href="/blog" className="hover:text-emerald-400">Blog</Link></li>
            <li><Link href="/privacidade" className="hover:text-emerald-400">Privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-emerald-400">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h3 className="text-white font-bold mb-3 text-sm">Nossos Sites</h3>
          <div className="flex flex-wrap gap-3 text-xs">
            {sites.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">{s.name}</a>)}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-xs">
        &copy; {new Date().getFullYear()} NotaFacil. Todas as calculadoras funcionam no seu navegador.
      </div>
    </footer>
  );
}
