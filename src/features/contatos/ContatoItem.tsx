import React, { useState, ChangeEvent } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { removerContato, editarContato } from './contatosSlice';
import { Contato } from './contatosSlice';
import styled from 'styled-components';

interface ContatoItemProps {
  contato: Contato;
}

// ===== STYLED COMPONENTS =====
const Card = styled.div`
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Name = styled.h3`
  margin: 0;
  color: #2c3e50;
`;

const Email = styled.p`
  margin: 0;
  color: #666;
`;

const Phone = styled.p`
  margin: 0;
  color: #666;
`;

const Actions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;
`;

const Button = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;

  &.edit {
    background-color: #3498db;
    color: white;
    &:hover {
      background-color: #2980b9;
    }
  }

  &.delete {
    background-color: #e74c3c;
    color: white;
    &:hover {
      background-color: #c0392b;
    }
  }

  &.save {
    background-color: #2ecc71;
    color: white;
    &:hover {
      background-color: #27ae60;
    }
  }

  &.cancel {
    background-color: #95a5a6;
    color: white;
    &:hover {
      background-color: #7f8c8d;
    }
  }
`;

const Input = styled.input`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
  margin-bottom: 8px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;
// ===== FIM STYLED COMPONENTS =====

const ContatoItem: React.FC<ContatoItemProps> = ({ contato }) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editData, setEditData] = useState({
    nome: contato.nome,
    email: contato.email,
    telefone: contato.telefone,
  });

  const handleDelete = () => {
    if (window.confirm('Tem certeza que deseja remover este contato?')) {
      dispatch(removerContato(contato.id));
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    dispatch(
      editarContato({
        id: contato.id,
        ...editData,
      })
    );
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      nome: contato.nome,
      email: contato.email,
      telefone: contato.telefone,
    });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Card>
      {isEditing ? (
        <div>
          <Input
            type="text"
            name="nome"
            value={editData.nome}
            onChange={handleChange}
            placeholder="Nome completo"
          />
          <Input
            type="email"
            name="email"
            value={editData.email}
            onChange={handleChange}
            placeholder="E-mail"
          />
          <Input
            type="tel"
            name="telefone"
            value={editData.telefone}
            onChange={handleChange}
            placeholder="Telefone"
          />
          <Actions>
            <Button className="save" onClick={handleSave}>
              Salvar
            </Button>
            <Button className="cancel" onClick={handleCancel}>
              Cancelar
            </Button>
          </Actions>
        </div>
      ) : (
        <div>
          <Info>
            <Name>{contato.nome}</Name>
            <Email>📧 {contato.email}</Email>
            <Phone>📱 {contato.telefone}</Phone>
          </Info>
          <Actions>
            <Button className="edit" onClick={handleEdit}>
              Editar
            </Button>
            <Button className="delete" onClick={handleDelete}>
              Remover
            </Button>
          </Actions>
        </div>
      )}
    </Card>
  );
};

export default ContatoItem;