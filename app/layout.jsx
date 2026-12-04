import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/cyrillic-400.css'
import './globals.css'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { ProjectReleasesProvider } from '../components/useProjectReleases'

export const metadata = {
  title: {
    default: 'STEALTHNET RW SYSTEM — панель для Remnawave',
    template: '%s · STEALTHNET',
  },
  description:
    'Панель продажи VPN-подписок для Remnawave: Telegram-бот, мини-приложение и кабинет на сайте. Установка STEALTHNET и каталог модулей.',
  icons: { icon: '/brand.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <a className="skip" href="#content">
          Перейти к содержимому
        </a>
        <SiteHeader />
        <div id="content" tabIndex={-1}>
          <ProjectReleasesProvider>{children}</ProjectReleasesProvider>
        </div>
        <SiteFooter />
      </body>
    </html>
  )
}
