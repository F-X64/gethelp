export type Country = {
  code: string;
  slug: string;
  name: string;
  flag: string;
  emergencyPhone: string;
  language: string;
  region: string;
};

// All countries, using shareable lowercase slugs.
// Language codes: ISO 639-1. Regions: english | western | northern | southern | eastern
export const EUROPE_COUNTRIES: Country[] = [
  { code: 'AL', slug: 'al', name: 'Albania',               flag: '🇦🇱', emergencyPhone: '112', language: 'sq', region: 'southern' },
  { code: 'AD', slug: 'ad', name: 'Andorra',               flag: '🇦🇩', emergencyPhone: '112', language: 'ca', region: 'southern' },
  { code: 'AT', slug: 'at', name: 'Austria',               flag: '🇦🇹', emergencyPhone: '112', language: 'de', region: 'western'  },
  { code: 'BY', slug: 'by', name: 'Belarus',               flag: '🇧🇾', emergencyPhone: '102', language: 'be', region: 'eastern'  },
  { code: 'BE', slug: 'be', name: 'Belgium',               flag: '🇧🇪', emergencyPhone: '112', language: 'nl', region: 'western'  },
  { code: 'BA', slug: 'ba', name: 'Bosnia and Herzegovina', flag: '🇧🇦', emergencyPhone: '112', language: 'bs', region: 'southern' },
  { code: 'BG', slug: 'bg', name: 'Bulgaria',              flag: '🇧🇬', emergencyPhone: '112', language: 'bg', region: 'eastern'  },
  { code: 'HR', slug: 'hr', name: 'Croatia',               flag: '🇭🇷', emergencyPhone: '112', language: 'hr', region: 'southern' },
  { code: 'CZ', slug: 'cz', name: 'Czechia',               flag: '🇨🇿', emergencyPhone: '112', language: 'cs', region: 'eastern'  },
  { code: 'DK', slug: 'dk', name: 'Denmark',               flag: '🇩🇰', emergencyPhone: '112', language: 'da', region: 'northern' },
  { code: 'EE', slug: 'ee', name: 'Estonia',               flag: '🇪🇪', emergencyPhone: '112', language: 'et', region: 'eastern'  },
  { code: 'FI', slug: 'fi', name: 'Finland',               flag: '🇫🇮', emergencyPhone: '112', language: 'fi', region: 'northern' },
  { code: 'FR', slug: 'fr', name: 'France',                flag: '🇫🇷', emergencyPhone: '112', language: 'fr', region: 'western'  },
  { code: 'DE', slug: 'de', name: 'Germany',               flag: '🇩🇪', emergencyPhone: '112', language: 'de', region: 'western'  },
  { code: 'GR', slug: 'gr', name: 'Greece',                flag: '🇬🇷', emergencyPhone: '112', language: 'el', region: 'southern' },
  { code: 'HU', slug: 'hu', name: 'Hungary',               flag: '🇭🇺', emergencyPhone: '112', language: 'hu', region: 'eastern'  },
  { code: 'IS', slug: 'is', name: 'Iceland',               flag: '🇮🇸', emergencyPhone: '112', language: 'is', region: 'northern' },
  { code: 'IE', slug: 'ie', name: 'Ireland',               flag: '🇮🇪', emergencyPhone: '112', language: 'en', region: 'northern' },
  { code: 'IT', slug: 'it', name: 'Italy',                 flag: '🇮🇹', emergencyPhone: '112', language: 'it', region: 'southern' },
  { code: 'LV', slug: 'lv', name: 'Latvia',                flag: '🇱🇻', emergencyPhone: '112', language: 'lv', region: 'eastern'  },
  { code: 'LI', slug: 'li', name: 'Liechtenstein',         flag: '🇱🇮', emergencyPhone: '112', language: 'de', region: 'western'  },
  { code: 'LT', slug: 'lt', name: 'Lithuania',             flag: '🇱🇹', emergencyPhone: '112', language: 'lt', region: 'eastern'  },
  { code: 'LU', slug: 'lu', name: 'Luxembourg',            flag: '🇱🇺', emergencyPhone: '112', language: 'lb', region: 'western'  },
  { code: 'MT', slug: 'mt', name: 'Malta',                 flag: '🇲🇹', emergencyPhone: '112', language: 'en', region: 'southern' },
  { code: 'MD', slug: 'md', name: 'Moldova',               flag: '🇲🇩', emergencyPhone: '112', language: 'ro', region: 'eastern'  },
  { code: 'MC', slug: 'mc', name: 'Monaco',                flag: '🇲🇨', emergencyPhone: '112', language: 'fr', region: 'western'  },
  { code: 'ME', slug: 'me', name: 'Montenegro',            flag: '🇲🇪', emergencyPhone: '112', language: 'sr', region: 'southern' },
  { code: 'NL', slug: 'nl', name: 'Netherlands',           flag: '🇳🇱', emergencyPhone: '112', language: 'nl', region: 'western'  },
  { code: 'MK', slug: 'mk', name: 'North Macedonia',       flag: '🇲🇰', emergencyPhone: '112', language: 'mk', region: 'southern' },
  { code: 'NO', slug: 'no', name: 'Norway',                flag: '🇳🇴', emergencyPhone: '112', language: 'no', region: 'northern' },
  { code: 'PL', slug: 'pl', name: 'Poland',                flag: '🇵🇱', emergencyPhone: '112', language: 'pl', region: 'eastern'  },
  { code: 'PT', slug: 'pt', name: 'Portugal',              flag: '🇵🇹', emergencyPhone: '112', language: 'pt', region: 'southern' },
  { code: 'RO', slug: 'ro', name: 'Romania',               flag: '🇷🇴', emergencyPhone: '112', language: 'ro', region: 'eastern'  },
  { code: 'SM', slug: 'sm', name: 'San Marino',            flag: '🇸🇲', emergencyPhone: '112', language: 'it', region: 'southern' },
  { code: 'RS', slug: 'rs', name: 'Serbia',                flag: '🇷🇸', emergencyPhone: '192', language: 'sr', region: 'southern' },
  { code: 'SK', slug: 'sk', name: 'Slovakia',              flag: '🇸🇰', emergencyPhone: '112', language: 'sk', region: 'eastern'  },
  { code: 'SI', slug: 'si', name: 'Slovenia',              flag: '🇸🇮', emergencyPhone: '112', language: 'sl', region: 'southern' },
  { code: 'ES', slug: 'es', name: 'Spain',                 flag: '🇪🇸', emergencyPhone: '112', language: 'es', region: 'southern' },
  { code: 'SE', slug: 'se', name: 'Sweden',                flag: '🇸🇪', emergencyPhone: '112', language: 'sv', region: 'northern' },
  { code: 'CH', slug: 'ch', name: 'Switzerland',           flag: '🇨🇭', emergencyPhone: '112', language: 'de', region: 'western'  },
  { code: 'UA', slug: 'ua', name: 'Ukraine',               flag: '🇺🇦', emergencyPhone: '102', language: 'uk', region: 'eastern'  },
  { code: 'GB', slug: 'gb', name: 'United Kingdom',        flag: '🇬🇧', emergencyPhone: '999', language: 'en', region: 'northern' },
  { code: 'US', slug: 'us', name: 'United States',         flag: '🇺🇸', emergencyPhone: '911', language: 'en', region: 'northAmerica' },
  { code: 'CA', slug: 'ca', name: 'Canada',                flag: '🇨🇦', emergencyPhone: '911', language: 'en', region: 'northAmerica' },
  { code: 'AU', slug: 'au', name: 'Australia',             flag: '🇦🇺', emergencyPhone: '000', language: 'en', region: 'oceania' },
];

export const COUNTRY_BY_SLUG = Object.fromEntries(
  EUROPE_COUNTRIES.map((country) => [country.slug, country])
);
