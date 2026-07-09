import React from 'react';
import { useAppSelector } from '../../app/hooks';
import ContatoItem from './ContatoItem';
import styled from 'styled-components';

const ListContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const Title = styled.h2`
  color: #333;
  text-align: center;
  margin-bottom: 30px;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #666;
  font-size: 18px;
  padding: 40px;
  background: #f9f9f9;
  border-radius: 8px;
`;

const ContatosList: React.FC = () => {
  const contatos = useAppSelector((state) => state.contatos.contatos);

  return (
    <ListContainer>
      <Title>Lista de Contatos</Title>
      {contatos.length === 0 ? (
        <EmptyMessage>Nenhum contato cadastrado</EmptyMessage>
      ) : (
        contatos.map((contato) => (
          <ContatoItem key={contato.id} contato={contato} />
        ))
      )}
    </ListContainer>
  );
};

export default ContatosList;