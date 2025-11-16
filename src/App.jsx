import React, { useState } from 'react';
import './App.css';

function App() {
  // 1. Создаем state для списка альбомов
  const [albums, setAlbums] = useState([
    { id: 1, text: 'Depeche Mode - Violator' },
    { id: 2, text: 'Moby - Play' }
  ]);

  // 2. Создаем state для текста в поле ввода
  const [inputValue, setInputValue] = useState('');

  // 3. Функция для добавления альбома
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newAlbum = {
      id: Date.now(),
      text: inputValue
    };

    // Обновляем state: берем все старые альбомы (...albums) и добавляем новый
    setAlbums([...albums, newAlbum]);
    setInputValue('');
  };

  // 4. Функция для удаления альбома
  const handleRemove = (id) => {
    setAlbums(albums.filter(album => album.id !== id));
  };

  return (
    <div className="App">
      <header>
        <h1>My Whishlist</h1>
      </header>

      {/* Форма для добавления */}
      <form onSubmit={handleSubmit} className="wishlist-form">
        <input 
          type="text"
          placeholder="Артист - Название альбома"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Добавить в список</button>
      </form>

      {/* Список */}
      <ul className="wishlist">
        {albums.map(album => (
          <li key={album.id}>
            <span>{album.text}</span>
            <button onClick={() => handleRemove(album.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;