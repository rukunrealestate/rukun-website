import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import { getDictionary, localePath, type Locale } from '@/lib/i18n'
import { categoryTitle, parseCategory } from '@/lib/categories'
import { areaGuides, areaGuideKeys } from '@/lib/areaGuides'

const popularSlugs = [
  'apartments-for-sale-in-beirut',
  'apartments-for-rent-in-beirut',
  'apartments-for-rent-in-achrafieh',
  'apartments-for-sale-in-metn',
  'offices-for-rent-in-beirut',
  'land-for-sale',
]

export default function Footer({ lang }: { lang: Locale }) {
  const t = getDictionary(lang)
  const href = (path: string) => localePath(lang, path)

  return (
    <footer className="bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/rukun-arch.svg" alt="" width={44} height={50} className="h-12 w-auto" />
              <div className="flex flex-col gap-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/rukun-wordmark.svg" alt="Rukun" width={110} height={28} className="h-6 w-auto" />
                <div className="text-[10px] text-brand-gold tracking-widest uppercase">{t.nav.realEstate} · {t.nav.interiorDesign}</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{t.footer.tagline}</p>
            <div className="flex gap-3 mt-6">
                <a href="https://www.instagram.com/rukun.lb_by_mirna/" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:border-brand-gold hover:text-brand-gold transition-colors text-xs font-bold">
                IG
              </a>
              <a href="https://www.facebook.com/profile.php?id=61583621370479" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:border-brand-gold hover:text-brand-gold transition-colors text-xs font-bold">
                FB
              </a>
              <a href="https://wa.me/9613709240" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:border-brand-gold hover:text-brand-gold transition-colors">
                <Phone size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5">
              {[
                { label: t.nav.home, href: href('/') },
                { label: t.nav.properties, href: href('/properties') },
                { label: t.footer.ourServices, href: `${href('/')}#services` },
                { label: t.areas.nav, href: href('/areas') },
                { label: t.blog.nav, href: href('/blog') },
                { label: t.leads.ownerNav, href: href('/list-your-property') },
                { label: t.footer.aboutUs, href: href('/about') },
                { label: t.footer.contact, href: href('/contact') },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-brand-gold text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular searches */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">{t.footer.popular}</h4>
            <ul className="space-y-2.5">
              {popularSlugs.map((slug) => (
                <li key={slug}>
                  <Link href={href(`/properties/${slug}`)} className="text-gray-400 hover:text-brand-gold text-sm transition-colors">
                    {categoryTitle(parseCategory(slug)!, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">{t.footer.contact}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <MapPin size={15} className="text-brand-gold mt-0.5 shrink-0" />
                <span>{t.footer.location}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Phone size={15} className="text-brand-gold shrink-0" />
                <a href="tel:+9613709240" dir="ltr" className="hover:text-brand-gold transition-colors">+961 3 709 240</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <Mail size={15} className="text-brand-gold shrink-0" />
                <a href="mailto:rukunleb@gmail.com" className="hover:text-brand-gold transition-colors">rukunleb@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Area guides: a sitewide link to each, so search engines see them as key pages */}
        <nav className="border-t border-white/5 mt-12 pt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="text-white font-heading font-semibold">{t.areas.nav}:</span>
          {areaGuideKeys.map((key) => (
            <Link key={key} href={href(`/areas/${key}`)} className="text-gray-400 hover:text-brand-gold transition-colors">
              {t.areas.guideTitle.replace('{area}', areaGuides[key].name[lang])}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">© {new Date().getFullYear()} {t.footer.rights}</p>
          <p className="text-gray-600 text-xs">{t.footer.bottom}</p>
        </div>
      </div>
    </footer>
  )
}
