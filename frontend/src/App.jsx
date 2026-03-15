import React from 'react';
import Layout from './components/Layout';
import InteractionForm from './components/InteractionForm';
import ChatInterface from './components/ChatInterface';

function App() {
  return (
    <Layout>
      <InteractionForm />
      <ChatInterface />
    </Layout>
  );
}

export default App;
