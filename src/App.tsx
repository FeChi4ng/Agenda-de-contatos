import React from 'react';
import ContatoForm from './features/contatos/ContatoForm';
import ContatosList from './features/contatos/ContatosList';
import GlobalStyles from './styles/GlobalStyles';
import styled from 'styled-components';

const AppContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.header`
  text-align: center;
  color: white;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
`;

const App: React.FC = () => {
  return (
    <>
      <GlobalStyles />
      <AppContainer>
        <Header>
          <Title>📇 Agenda de Contatos</Title>
          <Subtitle>Gerencie seus contatos de forma simples e organizada</Subtitle>
        </Header>
        <ContatoForm />
        <ContatosList />
      </AppContainer>
    </>
  );
};

export default App;