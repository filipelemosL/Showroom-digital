import React, { useEffect } from 'react';
import Header from '../components/Header';

type Props = {};

const Homepage: React.FC<Props> = () => {
  useEffect(() => {
    
  }, []);

  return (
    <div className="page-homepage">
      <Header title="Showroom Digital" />

      <main style={{ padding: '2rem' }}>
        <h1></h1>
        <p></p>
      </main>
    </div>
  );
};

export default Homepage;