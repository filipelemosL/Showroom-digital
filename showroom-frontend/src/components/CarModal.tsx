import React from 'react';
import '../styles/CarModal.css';
import type { Car } from './CardCar';

type CarModalProps = {
  car?: Car | null;
  isOpen: boolean;
  onClose?: () => void;
};

const CarModal: React.FC<CarModalProps> = ({ car, isOpen, onClose }) => {
  if (!isOpen || !car) return null;

  return (
    <div className="car-modal" onClick={onClose}>
      <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={{ float: 'right' }}>Close</button>
        <h2>{car.title}</h2>
        {car.image && <img src={car.image} alt={car.title} />}
        {typeof car.price === 'number' && <p>Price: €{car.price}</p>}
        <div>
          <p>More details about the car can go here.</p>
        </div>
      </div>
    </div>
  );
};

export default CarModal;
