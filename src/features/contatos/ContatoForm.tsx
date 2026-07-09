import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { adicionarContato } from './contatosSlice';
import styled from 'styled-components';

interface FormData {
  nome: string;
  email: string;
  telefone: string;
}

// ===== STYLED COMPONENTS =====
const FormContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  color: #333;
  text-align: center;
  margin-bottom: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Label = styled.label`
  font-weight: 500;
  color: #555;
`;

const Input = styled.input`
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const Button = styled.button`
  padding: 12px;
  background-color: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #27ae60;
  }

  &:disabled {
    background-color: #95a5a6;
    cursor: not-allowed;
  }
`;
// ===== FIM STYLED COMPONENTS =====

const ContatoForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState<FormData>({
    nome: '',
    email: '',
    telefone: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.nome && formData.email && formData.telefone) {
      dispatch(adicionarContato(formData));
      setFormData({
        nome: '',
        email: '',
        telefone: '',
      });
    }
  };

  const isFormValid = formData.nome && formData.email && formData.telefone;

  return (
    <FormContainer>
      <Title>Adicionar Novo Contato</Title>
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Label>Nome completo</Label>
          <Input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Digite o nome completo"
            required
          />
        </InputGroup>

        <InputGroup>
          <Label>E-mail</Label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Digite o e-mail"
            required
          />
        </InputGroup>

        <InputGroup>
          <Label>Telefone</Label>
          <Input
            type="tel"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="Digite o telefone"
            required
          />
        </InputGroup>

        <Button type="submit" disabled={!isFormValid}>
          Adicionar Contato
        </Button>
      </Form>
    </FormContainer>
  );
};

export default ContatoForm;