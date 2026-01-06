import { TicTacToeGame } from './components/Game';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  
  if (!app) {
    console.error('Элемент #app не найден!');
    return;
  }

  new TicTacToeGame(app);
});