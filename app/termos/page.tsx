import Link from "next/link";

export default function Termos() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link href="/" className="hover:text-emerald-600">Home</Link> &gt; <span className="text-gray-700">Termos de Uso</span></nav>
      <h1 className="text-3xl font-bold mb-6">Termos de Uso</h1>
      <div className="prose max-w-none text-gray-600 space-y-4 text-sm">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2 className="text-lg font-bold text-gray-900">1. Aceitacao</h2>
        <p>Ao usar o NotaFacil, voce concorda com estes termos.</p>
        <h2 className="text-lg font-bold text-gray-900">2. Servico</h2>
        <p>O NotaFacil oferece calculadoras academicas gratuitas para fins educacionais. Os resultados sao aproximados e nao substituem os calculos oficiais da sua instituicao.</p>
        <h2 className="text-lg font-bold text-gray-900">3. Precisao</h2>
        <p>Embora nos esforcemos para manter os calculos precisos, os resultados podem divergir dos criterios especificos da sua universidade. Consulte sempre o regimento academico da sua instituicao.</p>
        <h2 className="text-lg font-bold text-gray-900">4. Responsabilidade</h2>
        <p>O NotaFacil nao se responsabiliza por decisoes academicas tomadas com base nos resultados das calculadoras. Use como referencia, nao como fonte oficial.</p>
        <h2 className="text-lg font-bold text-gray-900">5. Propriedade Intelectual</h2>
        <p>Todo o conteudo do site e protegido por direitos autorais.</p>
        <h2 className="text-lg font-bold text-gray-900">6. Contato</h2>
        <p><span className="text-emerald-600">contato@nota.itbooster.com.br</span></p>
      </div>
    </div>
  );
}
