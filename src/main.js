import './scss/main.scss';
import { calendarData } from './data/calendarData';

const calendar = document.querySelector(".calendar__grid");

const createCalendar = () => {
  for (let i = 0; i < 24; i++) {
    const button = document.createElement('button');
    button.textContent = i + 1;
    calendar.append(button);
    button.classList.add('calendar__window');
    button.id = `${i + 1}`;

    const door = document.createElement('span');
    door.classList.add('calendar__door');
    door.textContent = i + 1;
    button.append(door);

    const paper = document.createElement('div');
    paper.classList.add('calendar__paper');
    button.append(paper);
  }
};

createCalendar();

const fillPaper = (data, paper) => {
  paper.innerHTML = '';

  const title = document.createElement('h2');
  title.textContent = data.title;

  const text = document.createElement('p');
  text.textContent = data.text;

  const image = document.createElement('img');
  image.src = data.image;
  image.alt = data.caption;

  const caption = document.createElement('p');
  caption.textContent = data.caption;

  paper.append(title, text, image, caption);
};



calendar.addEventListener('click', (event) => {
  const button = event.target.closest('.calendar__window');
  if (!button) return;

  button.classList.add('is-open');

  const paper = button.querySelector('.calendar__paper');
  paper.classList.add('window-open');

  const data = calendarData.find(item => item.day === button.id);
  fillPaper(data, paper);
});

