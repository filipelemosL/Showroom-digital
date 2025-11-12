import React, { useEffect } from 'react';
import Header from '../components/Header';
import '../styles/Homepage.css';

type Props = {};

const Homepage: React.FC<Props> = () => {
  useEffect(() => {
    
  }, []);

  return (
    <div className="page-homepage">
      <Header title="Showroom Digital" />

      <main>
        <h1>Bem-vindo ao Showroom</h1>
        <p>Use a busca e os filtros para encontrar o que procura.</p>
      </main>
    </div>
  );
};

export default Homepage;