import { useEffect, useState } from 'react';
import { listarServicos } from '../services/api.js';

function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function Servicos() {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    listarServicos()
      .then((dados) => setServicos(dados))
      .catch((e) => setErro(e.message || 'Não foi possível carregar os serviços.'))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <section>
      <h1>Catálogo de serviços</h1>
      {carregando && <p>Carregando...</p>}
      {erro && <p className="erro">{erro}</p>}
      {!carregando && !erro && (
        <table className="tabela">
          <thead>
            <tr>
              <th>Serviço</th>
              <th>Duração</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {servicos.map((servico) => (
              <tr key={servico.id}>
                <td>{servico.nome}</td>
                <td>{servico.duracaoMinutos} min</td>
                <td>{formatarMoeda(servico.valor)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
