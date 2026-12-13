import Link from "next/link";

const sites = [
  { name: "SenhaSegura", url: "https://senha.itbooster.com.br" },
  { name: "AudioFacil", url: "https://audio.itbooster.com.br" },
  { name: "CalculaFacil", url: "https://calcula.itbooster.com.br" },
  { name: "ConverteFacil", url: "https://converte.itbooster.com.br" },
  { name: "CoresFacil", url: "https://cores.itbooster.com.br" },
  { name: "CurriculoFacil", url: "https://curriculo.itbooster.com.br" },
  { name: "DataFacil", url: "https://data.itbooster.com.br" },
  { name: "DescontoFacil", url: "https://desconto.itbooster.com.br" },
  { name: "GeradorFacil", url: "https://gerador.itbooster.com.br" },
  { name: "ImagemFacil", url: "https://imagem.itbooster.com.br" },
  { name: "JogosFacil", url: "https://jogos.itbooster.com.br" },
  { name: "LegendaFacil", url: "https://legenda.itbooster.com.br" },
  { name: "MapaFacil", url: "https://mapa.itbooster.com.br" },
  { name: "PDFRapido", url: "https://pdf.itbooster.com.br" },
  { name: "QRFacil", url: "https://qr.itbooster.com.br" },
  { name: "SaudeFacil", url: "https://saude.itbooster.com.br" },
  { name: "SorteioFacil", url: "https://sorteio.itbooster.com.br" },
  { name: "TextoFacil", url: "https://texto.itbooster.com.br" },
  { name: "TimerFacil", url: "https://timer.itbooster.com.br" },
  { name: "ValidaFacil", url: "https://valida.itbooster.com.br" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <path d="M8 7h6" />
                <path d="M8 11h4" />
              </svg>
            </div>
            <span className="text-gray-900 font-bold text-base">NotaFacil</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Calculadoras academicas online e gratuitas para estudantes brasileiros. Sem cadastro, sem instalacao.
          </p>
        </div>

        {/* Ferramentas */}
        <div>
          <h3 className="text-gray-900 font-bold text-sm mb-3">Ferramentas</h3>
          <ul className="space-y-2">
            <li><Link href="/media-ponderada" className="text-gray-500 hover:text-amber-600 transition-colors">Media Ponderada</Link></li>
            <li><Link href="/media-aritmetica" className="text-gray-500 hover:text-amber-600 transition-colors">Media Aritmetica</Link></li>
            <li><Link href="/nota-enem" className="text-gray-500 hover:text-amber-600 transition-colors">Nota ENEM</Link></li>
            <li><Link href="/coeficiente-rendimento" className="text-gray-500 hover:text-amber-600 transition-colors">CR/CRA</Link></li>
            <li><Link href="/conversor-nota" className="text-gray-500 hover:text-amber-600 transition-colors">Conversor de Notas</Link></li>
            <li><Link href="/simulador-aprovacao" className="text-gray-500 hover:text-amber-600 transition-colors">Simulador Aprovacao</Link></li>
          </ul>
        </div>

        {/* Institucional */}
        <div>
          <h3 className="text-gray-900 font-bold text-sm mb-3">Institucional</h3>
          <ul className="space-y-2">
            <li><Link href="/sobre" className="text-gray-500 hover:text-amber-600 transition-colors">Sobre</Link></li>
            <li><Link href="/blog" className="text-gray-500 hover:text-amber-600 transition-colors">Blog</Link></li>
            <li><Link href="/privacidade" className="text-gray-500 hover:text-amber-600 transition-colors">Privacidade</Link></li>
            <li><Link href="/termos" className="text-gray-500 hover:text-amber-600 transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>

        {/* Mais ferramentas */}
        <div>
          <h3 className="text-gray-900 font-bold text-sm mb-3">Mais Ferramentas</h3>
          <div className="flex flex-wrap gap-1.5">
            {sites.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs hover:bg-amber-50 hover:text-amber-600 transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Attribution */}
      <div className="border-t border-gray-200 text-center py-6 text-xs text-gray-400">
        &copy; {new Date().getFullYear()} NotaFacil &middot; Feito com carinho pela{" "}
        <a href="https://itbooster.com.br" target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:text-amber-600 transition-colors">
          IT Booster
        </a>
      </div>
    </footer>
  );
}
