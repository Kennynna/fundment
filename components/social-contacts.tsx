import Image from "next/image";
import { contactDetails } from "@/lib/contact-details";

const channels = [
  {
    name: "Telegram",
    icon: "/icons/telegram.svg",
    description: "Проект, вопросы и фотографии участка",
    url: contactDetails.telegram,
    className: "telegram",
  },
  {
    name: "WhatsApp",
    icon: "/icons/whatsapp.svg",
    description: "Обсудить фундамент или дренаж",
    url: contactDetails.whatsapp,
    className: "whatsapp",
  },
];

export function SocialContacts() {
  return (
    <div className="social-panel">
      <h3>
        Начнём
        <br />с разговора.
      </h3>
      <p className="social-intro">
        Выберите удобный мессенджер.
        <br />
        Расскажите о задаче и приложите проект, если он уже есть.
      </p>
      <div className="social-channels">
        {channels.map((channel) => (
          <a
            key={channel.name}
            className={`social-channel ${channel.className}`}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="social-icon">
              <Image src={channel.icon} alt="" width={36} height={36} />
            </span>
            <span className="social-channel-copy">
              <strong>{channel.name}</strong>
              <span>{channel.description}</span>
            </span>
          </a>
        ))}
      </div>
      <dl className="social-contact-details">
        <div>
          <dt>Мессенджеры</dt>
          <dd>{contactDetails.messengerPhone}</dd>
        </div>
        <div>
          <dt>Телефон для звонков</dt>
          <dd><a href={contactDetails.phoneLink}>{contactDetails.phone}</a></dd>
        </div>
        <div>
          <dt>Электронная почта</dt>
          <dd><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></dd>
        </div>
      </dl>
    </div>
  );
}
