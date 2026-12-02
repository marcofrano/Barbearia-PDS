import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cadastrarUsuario } from '../services/api.js';

const FORMULARIO_VAZIO = {
  nome: '',
  email: '',
  senha: '',
  papel: 'cliente',
  codigoBarbearia: '',
};

export default function Cadastro() {
  const [form, setForm] = useState(FORMULARIO_VAZIO);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  function atualizar(evento) {
    setForm({ ...form, [evento.target.name]: evento.target.value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      await cadastrarUsuario(form);
      navigate('/login', { state: { mensagem: 'Cadastro realizado com sucesso! Faça login.' } });
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  }

  return (
    <section className="pagina-auth">
      <h1>Cadastro</h1>
      <form className="formulario" onSubmit={enviar}>
        <label>
          Nome
          <input name="nome" value={form.nome} onChange={atualizar} />
        </label>

        <label>
          E-mail
          <input name="email" type="email" value={form.email} onChange={atualizar} />
        </label>

        <label>
          Senha
          <input name="senha" type="password" value={form.senha} onChange={atualizar} />
        </label>

        <label>
          Tipo de conta
          <select name="papel" value={form.papel} onChange={atualizar}>
            <option value="cliente">Cliente</option>
            <option value="barbeiro">Barbeiro</option>
          </select>
        </label>

        {form.papel === 'barbeiro' && (
          <label>
            Código da barbearia
            <input name="codigoBarbearia" value={form.codigoBarbearia} onChange={atualizar} />
          </label>
        )}

        {erro && <p className="erro">{erro}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
      <p>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </section>
  );
}
