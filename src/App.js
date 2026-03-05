import React, { useState, useEffect } from 'react';
import './App.css';
import { Scale } from './components/Scale';
import bgImg from './assets/background.png';
import item1Img from './assets/items/1.png';
import item2Img from './assets/items/2.png';
import item3Img from './assets/items/3.png';
import { backendData } from './backend';

const initialItems = [
  { id: 1, name: 'тыква', img: item1Img, weight: backendData.options[0].Number },
  { id: 2, name: 'чайник', img: item2Img, weight: backendData.options[1].Number },
  { id: 3, name: 'рыба', img: item3Img, weight: backendData.options[2].Number },
];

export const App = () => {
  const [items, setItems] = useState(initialItems);
  const [itemOnScale, setItemOnScale] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [weighedItems, setWeighedItems] = useState({});


  const handleDragStart = (e, item) => {
    setDraggedItem(item);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDropOnScale = () => {
    if (draggedItem && !itemOnScale) {
      setItems(prev => prev.filter(i => i.id !== draggedItem.id));
      setItemOnScale(draggedItem);
      setDraggedItem(null);

      setTimeout(() => {
        setItems(prev => [...prev, draggedItem]);
        setWeighedItems(prev => ({
          ...prev,
          [draggedItem.id]: { isReturned: true, weightInput: '', isCorrect: false }
        }));
        setItemOnScale(null);
      }, 2000);
    }
  };

  const handleInputChange = (id, value, actualWeight) => {
    const isCorrect = String(value) === String(actualWeight);
    setWeighedItems(prev => ({
      ...prev,
      [id]: { ...prev[id], weightInput: value, isCorrect }
    }));
  };

  return (
    <div className="container">
      <span>{backendData.questionText}</span>
      <div className="bg" style={{ backgroundImage: `url(${bgImg})` }}>
        <div className="table">
          <div className="items">
            {items.map(item => {
              const weighedState = weighedItems[item.id];
              return (
                <div
                  key={item.id}
                  className="item"
                  draggable={!weighedState?.isCorrect}
                  onDragStart={(e) => handleDragStart(e, item)}
                >
                  <img src={item.img} alt={item.name} />

                  {weighedState?.isReturned && (
                    <div className="question">
                      {!weighedState.isCorrect ? (
                        <>
                          <p>Сколько весит {item.name}</p>
                          <input
                            type="number"
                            value={weighedState.weightInput}
                            onChange={(e) => handleInputChange(item.id, e.target.value, item.weight)}
                          />
                        </>
                      ) : (
                        <p>{weighedState.weightInput} кг</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <Scale
            itemOnScale={itemOnScale}
            onDragOver={handleDragOver}
            onDrop={handleDropOnScale}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
