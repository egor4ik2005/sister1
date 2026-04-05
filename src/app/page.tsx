"use client";

import { useState, useEffect } from "react";
import { Play, X, Camera, Film, Clapperboard, MonitorPlay, Send, Phone } from "lucide-react";

// Моковые данные для портфолио
type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  mediaType: "video" | "photo";
  src: string;
};

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: "Пример работы",
    category: "Фото",
    mediaType: "photo",
    src: "/rabot/5375407899347195132.jpg",
  },
  {
    id: 2,
    title: "Пример работы",
    category: "Видео",
    mediaType: "video",
    src: "/rabot/IMG_3363.MOV",
  },
  {
    id: 3,
    title: "Пример работы",
    category: "Фото",
    mediaType: "photo",
    src: "/rabot/5375407899347195130.jpg",
  },
  {
    id: 4,
    title: "Пример работы",
    category: "Видео",
    mediaType: "video",
    src: "/rabot/IMG_3845.MOV",
  },
  {
    id: 5,
    title: "Пример работы",
    category: "Фото",
    mediaType: "photo",
    src: "/rabot/5375407899347195131.jpg",
  },
  {
    id: 6,
    title: "Пример работы",
    category: "Видео",
    mediaType: "video",
    src: "/rabot/IMG_4025.MOV",
  },
  {
    id: 7,
    title: "Пример работы",
    category: "Видео",
    mediaType: "video",
    src: "/rabot/IMG_4117.MOV",
  }
];

export default function Home() {
  const [selectedMedia, setSelectedMedia] = useState<{ src: string, mediaType: "video" | "photo" } | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const closeModal = () => setSelectedMedia(null);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Шапка / Навигация */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-foreground/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-accent font-heading text-2xl font-bold tracking-widest uppercase">
            VIKTORIA
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wider text-foreground/70 uppercase">
            <a href="#hero" className="hover:text-accent transition-colors">Главная</a>
            <a href="#portfolio" className="hover:text-accent transition-colors">Портфолио</a>
            <a href="#about" className="hover:text-accent transition-colors">Обо мне</a>
            <a href="#contact" className="hover:text-accent transition-colors">Контакты</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {/* Секция Hero */}
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Фоновое видео */}
          <div className="absolute inset-0 z-0 bg-black">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-[center_20%] opacity-60"
            >
              <source src="/rabot/IMG_3363.MOV" type="video/mp4" />
            </video>
            {/* Градиентный оверлей для лучшей читаемости текста */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
          </div>

          <div className="relative z-10 text-center px-4 md:px-12 lg:px-24 mt-16 max-w-5xl mx-auto flex flex-col items-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black tracking-tighter uppercase mb-6 drop-shadow-2xl text-foreground">
              Создаю визуальные <br /><span className="text-accent">Истории</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Профессиональная видеосъемка, коммерческие фильмы и сторителлинг, расширяющий границы визуального искусства.
            </p>
            <a
              href="#portfolio"
              className="px-10 py-4 bg-accent text-background font-bold tracking-widest font-heading uppercase hover:bg-white hover:scale-105 transition-all duration-300 rounded-sm"
            >
              Смотреть работы
            </a>
          </div>
        </section>

        {/* Секция Portfolio */}
        <section id="portfolio" className="py-24 md:py-32 bg-background px-4 md:px-12 lg:px-24">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-accent font-sans text-sm tracking-[0.3em] uppercase mb-4">Избранные проекты</h2>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground uppercase">Портфолио</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {portfolioData.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedMedia({ src: item.src, mediaType: item.mediaType })}
                  className="group relative aspect-[4/5] sm:aspect-[9/16] bg-neutral-900 flex flex-col items-center justify-center overflow-hidden cursor-pointer rounded-xl border border-foreground/5 shadow-lg"
                >
                  {item.mediaType === "video" ? (
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full block object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />
                  )}

                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none" />

                  {/* Иконка Play только для видео */}
                  {item.mediaType === "video" && (
                    <div className="absolute z-20 flex items-center justify-center w-16 h-16 rounded-full bg-accent/80 text-background opacity-80 backdrop-blur-sm scale-90 group-hover:scale-110 group-hover:opacity-100 group-hover:bg-accent transition-all duration-300 shadow-xl pointer-events-none">
                      <Play fill="currentColor" size={24} className="ml-1" />
                    </div>
                  )}

                  <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none">
                    <h4 className="text-foreground font-heading text-xl md:text-2xl uppercase tracking-wider font-bold drop-shadow-md">{item.title}</h4>
                    <p className="text-accent text-sm tracking-widest uppercase mt-2 font-medium">{item.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Секция About */}
        <section id="about" className="py-24 md:py-32 bg-[#0a0a0a] px-4 md:px-12 lg:px-24 border-y border-foreground/5">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="relative w-full md:w-1/2 mx-auto">
                {/* Рамка-декорация */}
                <div className="absolute -inset-4 border border-accent/20 rounded-2xl hidden md:block translate-x-4 -translate-y-4"></div>
                <div className="aspect-[4/5] bg-neutral-900 rounded-2xl relative overflow-hidden shadow-2xl z-10 border border-foreground/10">
                  <img
                    src="/rabot/IMG_20260405_182616_811.jpg"
                    alt="Видеограф"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="w-full md:w-1/2">
                <h2 className="text-accent font-sans text-sm tracking-[0.3em] uppercase mb-4">За кадром</h2>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground uppercase mb-8">Обо мне</h3>
                <div className="space-y-6 text-foreground/70 font-light leading-relaxed text-lg">
                  <p>
                    Я — визуальный рассказчик с более чем 10-летним опытом создания захватывающих историй через объектив камеры. Мой стиль работы объединяет кинематографичные техники с подлинными эмоциями.
                  </p>
                  <p>
                    От масштабных рекламных кампаний до камерных документальных фильмов и свадебных историй — к каждому проекту я подхожу с бескомпромиссным стремлением к визуальному совершенству.
                  </p>
                </div>

                {/* Навыки / Оборудование */}
                <div className="mt-12">
                  <h4 className="text-foreground font-heading text-xl uppercase tracking-wider mb-6 border-b border-foreground/10 pb-4">Навыки и Оборудование</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Camera className="text-accent" size={20} />
                      <span className="font-light">RED Komodo 6K / Sony FX3</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Film className="text-accent" size={20} />
                      <span className="font-light">Цветокоррекция (DaVinci Resolve)</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Clapperboard className="text-accent" size={20} />
                      <span className="font-light">Режиссура постановки</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/80">
                      <MonitorPlay className="text-accent" size={20} />
                      <span className="font-light">Профессиональный монтаж</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Секция Contact */}
        <section id="contact" className="py-24 md:py-32 bg-background px-4 md:px-12 lg:px-24 relative overflow-hidden">
          {/* Декоративный фон */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-full max-w-3xl aspect-square bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="container mx-auto max-w-5xl relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-accent font-sans text-sm tracking-[0.3em] uppercase mb-4">Связь со мной</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground uppercase mb-6 tracking-tight">Готовы к новому проекту?</h3>
              <p className="text-foreground/60 text-lg font-light max-w-2xl mx-auto">
                Открыта для коммерческих съемок, музыкальных клипов и творческих коллабораций по всему миру. Свяжитесь со мной удобным для вас способом.
              </p>
            </div>

            <div className="flex flex-col md:flex-row md:justify-center gap-6 max-w-4xl mx-auto">
              <a
                href="https://t.me/viktoriaaver"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full md:flex-1 flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]/80 p-8 rounded-2xl border border-foreground/10 backdrop-blur-md shadow-xl hover:border-accent hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-full bg-foreground/5 group-hover:bg-accent/20 flex items-center justify-center transition-colors duration-300">
                  <Send className="w-7 h-7 text-foreground group-hover:text-accent transition-colors duration-300 translate-x-[2px] -translate-y-[2px]" />
                </div>
                <div className="text-center">
                  <h4 className="text-foreground font-heading font-bold uppercase tracking-widest mb-1">Telegram</h4>
                  <p className="text-foreground/60 font-medium">@viktoriaaver</p>
                </div>
              </a>

              <a
                href="https://instagram.com/aveirtim.d"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full md:flex-1 flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]/80 p-8 rounded-2xl border border-foreground/10 backdrop-blur-md shadow-xl hover:border-accent hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-full bg-foreground/5 group-hover:bg-accent/20 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-foreground group-hover:text-accent transition-colors duration-300">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <div className="text-center">
                  <h4 className="text-foreground font-heading font-bold uppercase tracking-widest mb-1">Instagram</h4>
                  <p className="text-foreground/60 font-medium">@aveirtim.d</p>
                </div>
              </a>

              <a
                href="tel:+79000698003"
                className="group w-full md:flex-1 flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]/80 p-8 rounded-2xl border border-foreground/10 backdrop-blur-md shadow-xl hover:border-accent hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-full bg-foreground/5 group-hover:bg-accent/20 flex items-center justify-center transition-colors duration-300">
                  <Phone className="w-7 h-7 text-foreground group-hover:text-accent transition-colors duration-300" />
                </div>
                <div className="text-center">
                  <h4 className="text-foreground font-heading font-bold uppercase tracking-widest mb-1">Телефон</h4>
                  <p className="text-foreground/60 font-medium">8 900 069 80 03</p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background py-8 border-t border-foreground/10 text-center relative z-10">
        <p className="text-foreground/50 text-sm tracking-wider">
          &copy; {new Date().getFullYear()} VIKTORIA. Все права защищены.
        </p>
      </footer>

      {/* Лайтбокс / Модальное окно для медиа */}
      {isMounted && selectedMedia && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-300" onClick={closeModal}>
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 text-foreground/70 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all z-50 bg-black/50"
          >
            <X size={32} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full max-h-screen flex items-center justify-center relative p-4"
          >
            {selectedMedia.mediaType === "video" ? (
              <div className="w-full max-w-sm sm:max-w-md h-[80vh] sm:h-[85vh] bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative border border-foreground/10 flex items-center justify-center">
                <video
                  src={selectedMedia.src}
                  className="w-full h-full object-contain focus:outline-none"
                  controls
                  autoPlay
                  playsInline
                />
              </div>
            ) : (
              <img
                src={selectedMedia.src}
                alt="Просмотр"
                className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
