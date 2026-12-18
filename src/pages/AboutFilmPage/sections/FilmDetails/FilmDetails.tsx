import { IFilm } from "@/layers/entities/movie";
import LanguageIcon from "@/assets/img/details-language.svg?react";
import WalletIcon from "@/assets/img/details-wallet.svg?react";
import TicketIcon from "@/assets/img/details-ticket.svg?react";
import "./FilmDetails.scss";

interface FilmDetailsProps {
  film: IFilm;
}

const FilmDetails = ({ film }: FilmDetailsProps) => {
  const facts = [
    {
      label: "Язык оригинала",
      value: film.language?.trim().toUpperCase(),
      Icon: LanguageIcon,
    },
    {
      label: "Бюджет",
      value: film.budget?.trim(),
      Icon: WalletIcon,
    },
    {
      label: "Выручка",
      value: film.revenue?.trim() ? `${film.revenue.trim()} $` : "",
      Icon: TicketIcon,
    },
  ];
  const credits = [
    { label: "Режиссёр", value: film.director },
    { label: "Продакшен", value: film.production },
    { label: "Награды", value: film.awardsSummary },
  ];

  return (
    <section className="about-film" aria-labelledby="about-film-title">
      <div className="about-film__card">
        <header className="about-film__header">
          <h2 className="about-film__h2" id="about-film-title">
            О фильме
          </h2>
          <span className="about-film__eyebrow">Информация</span>
        </header>
        <dl className="about-film__facts">
          {facts.map(({ label, value, Icon }) => (
            <div className="about-film__fact" key={label}>
              <dt className="about-film__label">
                <Icon className="about-film__icon" aria-hidden="true" />
                <span>{label}</span>
              </dt>
              <dd
                className={`about-film__number${
                  value ? "" : " about-film__value--empty"
                }`}
                aria-label={value ? undefined : "Нет данных"}
              >
                {value || "—"}
              </dd>
            </div>
          ))}
        </dl>
        <dl className="about-film__credits">
          {credits.map(({ label, value }) => (
            <div className="about-film__credit" key={label}>
              <dt className="about-film__label">{label}</dt>
              <dd
                className={`about-film__value${
                  value?.trim() ? "" : " about-film__value--empty"
                }`}
              >
                {value?.trim() || "Нет данных"}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default FilmDetails;
