import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <article className="article">
      <h1 className="article__title">404 - Страница не найдена</h1>
      <p className="article__paragraph">
        Извините, такой страницы не существует.
      </p>
      <Link className="menu__item" to="/">
        На главную
      </Link>
    </article>
  );
}
