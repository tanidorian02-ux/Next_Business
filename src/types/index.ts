export interface Partner {
  name: string;
  categories: string[];
  logo: string;
  profile?: boolean;
}

export type Category =
  | 'Retail'
  | 'Vervoersmiddelen'
  | 'Bouw en Afwerking'
  | 'Diensten'
  | 'Verzorging'
  | 'Horeca'
  | 'Technologie'
  | 'Onderhoud'
  | 'Immo'
  | 'Communicatie en Signalisatie'
  | 'Architectuur en Interieur'
  | 'Recyclage'
  | 'Productie en Vakhandel'
  | 'Drukwerk en Geschenken'
  | 'Advies en Consultancy'
  | 'Events en Catering'
  | 'Logistiek en Transport'
  | 'Vastgoed'
  | 'HR en Personeelsdiensten';
