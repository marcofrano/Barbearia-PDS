import { createContext, useContext, useState } from 'react';

const CHAVE_STORAGE = 'usuarioLogado';

const AuthContext = createContext(null);

function lerUsuarioSalvo() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_STORAGE));
  } catch {
    return null;
  }
}

// Tela inicial de cada papel
export function telaInicial(papel) {
  return papel === 'barbeiro' ? '/barbeiro' : '/cliente';
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerUsuarioSalvo);

  function entrar(dados) {
    setUsuario(dados);
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(dados));
    } catch {
      // Sem localStorage o login vale só até recarregar a página
    }
  }

  function sair() {
    setUsuario(null);
    try {
      localStorage.removeItem(CHAVE_STORAGE);
    } catch {
      // Nada a fazer
    }
  }

  return <AuthContext.Provider value={{ usuario, entrar, sair }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
