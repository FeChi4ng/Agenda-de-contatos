import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';

// Tipo do contato
export interface Contato {
  id: string;
  nome: string;
  email: string;
  telefone: string;
}

// Estado inicial
interface ContatosState {
  contatos: Contato[];
}

const initialState: ContatosState = {
  contatos: [],
};

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionarContato: {
      reducer(state, action: PayloadAction<Contato>) {
        state.contatos.push(action.payload);
      },
      prepare({ nome, email, telefone }: Omit<Contato, 'id'>) {
        return {
          payload: {
            id: nanoid(),
            nome,
            email,
            telefone,
          },
        };
      },
    },
    removerContato(state, action: PayloadAction<string>) {
      state.contatos = state.contatos.filter(
        (contato) => contato.id !== action.payload
      );
    },
    editarContato(state, action: PayloadAction<Contato>) {
      const { id, nome, email, telefone } = action.payload;
      const contatoExistente = state.contatos.find(
        (contato) => contato.id === id
      );
      if (contatoExistente) {
        contatoExistente.nome = nome;
        contatoExistente.email = email;
        contatoExistente.telefone = telefone;
      }
    },
  },
});

export const { adicionarContato, removerContato, editarContato } =
  contatosSlice.actions;

export default contatosSlice.reducer;