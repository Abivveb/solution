import React, { useEffect, useState } from 'react';
import './Scale.css';
import scale2Img from '../assets/scale/2.png';
import scale3Img from '../assets/scale/3.png';
import scale4Img from '../assets/scale/4.png';
import scaleBodyImg from '../assets/scale/1.png';

export const Scale = ({ itemOnScale, onDragOver, onDrop }) => {
  const [scaleTopTop, setScaleTopTop] = useState('');
  const [boxTop, setBoxTop] = useState('');
  const [arrowRotation, setArrowRotation] = useState(0);

  useEffect(() => {
    if (itemOnScale) {
      setScaleTopTop('10px');
      setBoxTop('-150px');
      setArrowRotation(itemOnScale.weight * 18);
    } else {
      setScaleTopTop('');
      setBoxTop('');
      setArrowRotation(0);
    }
  }, [itemOnScale]);

  return (
    <div className="scale-container">
      <div
        className="box"
        style={{ top: boxTop }}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {itemOnScale && <img src={itemOnScale.img} alt={itemOnScale.name} />}
      </div>
      <img src={scale2Img} alt="scale top" className="scale-top" style={{ top: scaleTopTop }} />

      <div className="scale-body" style={{ backgroundImage: `url(${scaleBodyImg})` }}>
        <img src={scale3Img} alt="circle" className="circle" />
        <img
          src={scale4Img}
          alt="scale arrow"
          className="scale-arrow"
          style={{ transform: `rotateZ(${arrowRotation}deg)` }}
        />
      </div>
    </div>
  );
};
