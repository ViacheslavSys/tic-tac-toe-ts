import { TicTacToeGame } from './components/Game';
import './style.css';


const createLoadingScreen = () => {
  const loading = document.createElement('div');
  loading.className = 'loading';
  
  const spinner = document.createElement('div');
  spinner.className = 'loading-spinner';
  
  loading.appendChild(spinner);
  document.body.appendChild(loading);
  
  return loading;
};


const hideLoadingScreen = (loading: HTMLDivElement) => {
  setTimeout(() => {
    loading.classList.add('hidden');
    setTimeout(() => {
      loading.remove();
    }, 500);
  }, 500);
};


const startGame = () => {
  const app = document.getElementById('app');
  
  if (!app) {
    console.error('Элемент #app не найден!');
    return;
  }

  new TicTacToeGame(app);
};


document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = createLoadingScreen();

  window.addEventListener('load', () => {
    hideLoadingScreen(loadingScreen);
    startGame();
  });

  if (document.readyState === 'complete') {
    hideLoadingScreen(loadingScreen);
    startGame();
  }
});


window.addEventListener('error', (event) => {
  console.error('Ошибка в игре:', event.error);
  
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = `
      <div style="text-align: center; color: white; padding: 40px;">
        <h1>😕 Произошла ошибка</h1>
        <p>Попробуйте обновить страницу</p>
        <button onclick="location.reload()" style="
          background: white;
          color: #667eea;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 1.2em;
          cursor: pointer;
          margin-top: 20px;
        ">
          Обновить игру
        </button>
      </div>
    `;
  }
});