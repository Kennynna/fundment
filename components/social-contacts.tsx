import Image from "next/image";

// Replace the placeholder values with the company's verified URLs when supplied.
const channels: {
  name: string;
  icon: string;
  description: string;
  url: string | null;
  className: string;
}[] = [
  {
    name: "Telegram",
    icon: "/icons/telegram.svg",
    description: "Проект, вопросы и фотографии участка",
    url: "/blank.html",
    className: "telegram",
  },
  {
    name: "WhatsApp",
    icon: "/icons/whatsapp.svg",
    description: "Обсудить фундамент или дренаж",
    url: null,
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
        {channels.map((channel) => {
          const content = (
            <>
              <span className="social-icon">
                <Image src={channel.icon} alt="" width={36} height={36} />
              </span>
              <span className="social-channel-copy">
                <strong>{channel.name}</strong>
                <span>{channel.description}</span>
              </span>
            </>
          );
          return channel.url ? (
            <a
              key={channel.name}
              className={`social-channel ${channel.className}`}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content}
            </a>
          ) : (
            <div
              key={channel.name}
              className={`social-channel ${channel.className} social-channel-demo`}
              aria-label={`${channel.name}: демонстрационный контакт`}
            >
              {content}
            </div>
          );
        })}
      </div>
      <p className="social-demo-note">
        <span aria-hidden="true">+</span> Демонстрационный блок. Контакты
        компании появятся здесь.
      </p>
    </div>
  );
}
