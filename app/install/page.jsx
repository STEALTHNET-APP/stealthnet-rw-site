import Link from 'next/link'
import { BookOpen, Check, ChevronRight, Github } from 'lucide-react'
import CopyCommand from '../../components/CopyCommand'
import { InstallRelease } from '../../components/CurrentRelease'
import { firstLaunchGuide, installationGuide, repository } from '../../data/project'

export const metadata = { title: 'Установка панели' }

export default function InstallPage() {
  return (
    <main className="container install-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link href="/">Обзор</Link>
        <ChevronRight size={14} />
        <span aria-current="page">Установка</span>
      </nav>
      <h1>Установка панели</h1>
      <p className="page-intro">
        Разверните STEALTHNET на своём сервере и подключите его к работающей Remnawave.
      </p>
      <InstallRelease />
      <div className="install-layout">
        <article className="install-steps">
          <section>
            <h2>Запустите установщик</h2>
            <p>
              Подключитесь к серверу по SSH под root и выполните команду. Установщик запросит
              основной домен сервиса и почту владельца, при необходимости сам поставит Docker и
              помощника для обновлений из админки. Повторный запуск продолжает установку и ничего
              не перезаписывает.
            </p>
            <CopyCommand />
          </section>
          <section>
            <h2>Войдите в админку</h2>
            <p>
              В конце установки в терминале появятся адрес админки, почта и пароль владельца.
              Пароль показывается один раз: сохраните его и войдите по указанному адресу. Затем в
              меню профиля откройте «Безопасность» и включите вход по коду из приложения.
            </p>
          </section>
          <section>
            <h2>Подключите Remnawave</h2>
            <p>
              Откройте «Настройки → Remnawave», укажите адрес панели Remnawave и API-токен из её
              раздела «API-токены», затем нажмите «Проверить подключение». Если Remnawave стоит на
              этом же сервере, адрес — <code>http://remnawave:3000</code>.
            </p>
            <a className="doc-inline" href={installationGuide}>
              <BookOpen size={17} />
              Полное руководство по установке
            </a>
          </section>
          <section>
            <h2>Подключите бота и тарифы</h2>
            <p>
              В «Настройки → Бот» вставьте токен бота из @BotFather. В «Настройки → Оплата»
              выберите валюту — до создания тарифов, затем создайте тарифы и подключите платёжные
              системы. Мини-приложение и вход на сайт включаются в «Настройки → Кабинет и
              мини-приложение».
            </p>
            <a className="doc-inline" href={firstLaunchGuide}>
              <BookOpen size={17} />
              Первый запуск
            </a>
          </section>
        </article>
        <aside className="install-aside">
          <h2>Что понадобится</h2>
          <ul>
            <li>
              <Check />
              Сервер с Linux и Git
            </li>
            <li>
              <Check />
              Docker или права на его установку
            </li>
            <li>
              <Check />
              Remnawave с настроенными нодами
            </li>
            <li>
              <Check />
              Основной домен сервиса, например example.com, а не поддомен
            </li>
          </ul>
          <p>
            Направьте домен на сервер (A-запись @) и откройте порты 80 и 443, тогда сертификат
            выпустится сам. Если порты заняты, например nginx Remnawave, установщик положит
            готовый блок для Caddy и nginx в deploy/proxy-snippet.txt.
          </p>
          <p>
            Готовая сборка выпускается для x86_64. На ARM установщик соберёт панель из исходников,
            это 10–20 минут.
          </p>
          <a className="doc-inline" href={repository}>
            <Github size={16} />
            Исходный код панели
          </a>
        </aside>
      </div>
    </main>
  )
}
