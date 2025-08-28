import  { useState } from 'react';
import './App.css';

const keysRow1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
const keysRow2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
const keysRow3 = ['Z', 'X', 'C', 'V', 'B', 'N', 'M'];

function App() {
  const [text, setText] = useState('');

  const handleKeyClick = (key) => {
    if (key === 'Backspace') {
      setText((prev) => prev.slice(0, -1));
    } else if (key === 'Space') {
      setText((prev) => prev + ' ');
    } else if (key === 'Enter') {
      setText((prev) => prev + '\n');
    } else {
      setText((prev) => prev + key);
    }
  };

  const renderKeys = (keys) =>
    keys.map((key) => (
      <button key={key} className="key" onClick={() => handleKeyClick(key)}>
        {key}
      </button>
    ));

  return (
    <div className="app">
      <div className="display-screen">{text || 'Type something...'}</div>
      <div className="keyboard">
        <div className="keyboard-row">{renderKeys(keysRow1)}</div>
        <div className="keyboard-row">{renderKeys(keysRow2)}</div>
        <div className="keyboard-row">
          <button className="modifier" onClick={() => handleKeyClick('Shift')}>Shift</button>
          {renderKeys(keysRow3)}
          <button className="modifier" onClick={() => handleKeyClick('Backspace')}>Backspace</button>
        </div>
        <div className="keyboard-row">
          <button className="modifier" onClick={() => handleKeyClick('Ctrl')}>Ctrl</button>
          <button className="modifier" onClick={() => handleKeyClick('Alt')}>Alt</button>
          <button className="spacebar" onClick={() => handleKeyClick('Space')}>Space</button>
          <button className="modifier" onClick={() => handleKeyClick('Enter')}>Enter</button>
        </div>
      </div>
    </div>
  );
}

export default App;
