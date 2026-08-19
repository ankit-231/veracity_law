import { siteConfig } from './site'

export const contactLinks = {
  phoneHref: siteConfig.phoneHref,
  emailHref: `mailto:${siteConfig.email}`,
  whatsappHref: `https://wa.me/${siteConfig.whatsappNumber}`,
  viberHref: `viber://chat?number=${siteConfig.viberNumber}`,
  mapsHref: `https://www.google.com/maps?q=${siteConfig.geo.latitude},${siteConfig.geo.longitude}`
}
