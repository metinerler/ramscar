const BRAND_LOGO_MAP: Record<string, string> = {
  BMW: 'https://cdn.simpleicons.org/bmw',
  Fiat: '/brand-logos/fiat.png',
  Ford: 'https://cdn.simpleicons.org/ford',
  Hyundai: 'https://cdn.simpleicons.org/hyundai',
  Iveco: 'https://cdn.simpleicons.org/iveco',
  Mann: 'https://cdn.simpleicons.org/man',
  Mercedes: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg',
  Opel: 'https://cdn.simpleicons.org/opel',
  Peugeot: 'https://cdn.simpleicons.org/peugeot',
  Renault: 'https://cdn.simpleicons.org/renault',
  Toyota: 'https://cdn.simpleicons.org/toyota',
  Volkswagen: 'https://cdn.simpleicons.org/volkswagen',
  Volvo: 'https://cdn.simpleicons.org/volvo',
}

export const useBrandLogos = () => {
  const getBrandLogo = (brand?: string | null) => {
    if (!brand) return null
    return BRAND_LOGO_MAP[brand] || null
  }

  return {
    getBrandLogo,
  }
}
