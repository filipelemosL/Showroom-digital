import React from 'react';
import '../styles/CardCar.css';

export type Car = {
  id: string | number;
  title: string;
  price?: number;
  image?: string;
};

type CardCarProps = {
  car: Car;
  onClick?: (car: Car) => void;
};

const CardCar: React.FC<CardCarProps> = ({ car, onClick }) => {
  return (
    <article
      className="card-car"
      onClick={() => onClick?.(car)}
      style={{ border: '1px solid #e6e6e6', padding: 12, borderRadius: 6, cursor: 'pointer' }}
    >
      {car.image && <img src={car.image} alt={car.title} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 4 }} />}
      <h3 style={{ margin: '8px 0' }}>{car.title}</h3>
      {typeof car.price === 'number' && <div style={{ color: '#0070f3' }}>€{car.price}</div>}
    </article>
  );
};

export default CardCar;
