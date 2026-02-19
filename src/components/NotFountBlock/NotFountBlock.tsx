import './style.sass';

interface EmptyListProps {
  text: string;
}

export const NotFountBlock = ({ text }: EmptyListProps) => {
  return (
    <div className="not-found__container">
      <img src="/not_found.png" className="not-found__image" />
      <p className="not-found__text">{text}</p>
    </div>
  );
};
