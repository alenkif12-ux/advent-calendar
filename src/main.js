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
  }
};

createCalendar();

const createPaper = () => {
  const paper = document.createElement('div');
  paper.classList.add('calendar__paper');

  document.body.append(paper);
  

  return paper;
};

const paper = createPaper();

const fillPaper = (data, paper) => {
  paper.innerHTML = '';

  const closeButton = document.createElement('button');
  closeButton.classList.add('calendar__close');
  closeButton.textContent = '×';

  closeButton.addEventListener('click', () => {
    paper.classList.remove('window-open');
  });

  const title = document.createElement('h2');
  title.textContent = data.title;

  const text = document.createElement('p');
  text.textContent = data.text;

  const image = document.createElement('img');
  image.src = data.image;
  image.alt = data.caption;

  const caption = document.createElement('p');
  caption.textContent = data.caption;

  paper.append(closeButton, title, text, image, caption);
};



calendar.addEventListener('click', (event) => {

  const button = event.target.closest('.calendar__window');
  if (!button) return;

  const data = calendarData.find(item => item.day === button.id);

  if (!data) return;

  button.classList.add('is-open');

  paper.classList.add('window-open');
  fillPaper(data, paper);
});

