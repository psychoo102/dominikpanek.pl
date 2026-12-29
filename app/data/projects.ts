export type ProjectStatus = 'active' | 'experimental' | 'merged'

export interface Project {
  number: string
  name: string
  category: string
  status: string
  statusType: ProjectStatus
  description: string
  details: string
  technologies: string[]
  link: string | null
  linkLabel: string | null
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'OASIS MMO',
    category: 'Game development',
    status: 'W aktywnym rozwoju',
    statusType: 'active',
    description:
      'Projekt nowoczesnego multiplayer RPG inspirowanego koncepcją OASIS z Ready Player One. Świat, w którym gracze mogą rozwijać własne postacie, podejmować pracę, prowadzić działalność i budować swoją pozycję.',
    details:
      'Projekt obejmuje własną architekturę serwera, system kont, ekonomię gry oraz rozbudowane mechaniki rozgrywki. Zależy mi na stworzeniu pełnoprawnego świata MMORPG, a nie kolejnego serwera z kilkoma skryptami.',
    technologies: ['C#', 'SlipeServer', 'Nuxt', 'NestJS', 'PostgreSQL'],
    link: 'https://oasismmo.com',
    linkLabel: 'Strona projektu',
  },
  {
    number: '02',
    name: 'ToxicZone',
    category: 'Game servers & web',
    status: 'W aktywnym rozwoju',
    statusType: 'active',
    description:
      'Sieć serwerów zombie do Counter-Strike 1.6 z rozwojem postaci w stylu RPG. Gracze zdobywają EXP, wybierają klasy i wspólnie bronią się przed hordą.',
    details:
      'Projekt łączy serwer gry ze stroną internetową, która na żywo pokazuje liczbę graczy i aktualną mapę. Są na niej także rankingi graczy i klanów, profile ze statystykami oraz publiczna lista banów.',
    technologies: ['Counter-Strike 1.6', 'Nuxt', 'TypeScript', 'MariaDB', 'Docker'],
    link: 'https://toxiczone.pl',
    linkLabel: 'ToxicZone – serwery zombie CS 1.6',
  },
  {
    number: '03',
    name: 'HL Relay',
    category: 'Networking & infrastructure',
    status: 'Eksperymentalny',
    statusType: 'experimental',
    description:
      'Projekt warstwy pośredniczącej dla serwerów GoldSrc, której zadaniem jest przekazywanie i odpowiednie kierowanie ruchem UDP pomiędzy graczami a serwerami docelowymi.',
    details:
      'Eksperymentuję z analizą ruchu sieciowego, obsługą protokołów 47 i 48 oraz mechanizmem czasowego przypisywania połączeń do konkretnych instancji serwera. Celem jest stworzenie elastycznej infrastruktury relay, uwzględniającej specyfikę starszych protokołów gier.',
    technologies: [
      'Networking',
      'GoldSrc',
      'UDP',
      'Protocol Analysis',
    ],
    link: null,
    linkLabel: null,
  },
  {
    number: '04',
    name: 'GoldSrc Query Emulator',
    category: 'Networking & reverse engineering',
    status: 'Prototyp',
    statusType: 'experimental',
    description:
      'Niewielki serwer UDP emulujący odpowiedzi protokołu zapytań GoldSrc. Pozwala eksperymentować z tym, w jaki sposób zewnętrzne narzędzia rozpoznają serwery Counter-Strike 1.6.',
    details:
      'Projekt powstał między innymi po to, żeby zbadać zachowanie katalogów serwerów i narzędzi monitorujących wobec niestandardowych odpowiedzi na zapytania A2S_INFO. Stanowi również podstawę do dalszych eksperymentów z komunikacją sieciową GoldSrc.',
    technologies: ['UDP', 'GoldSrc', 'A2S_INFO', 'Protocol Analysis'],
    link: null,
    linkLabel: null,
  },
  {
    number: '05',
    name: 'SlipeServer — ASE Improvements',
    category: 'Open source contribution',
    status: 'Scalony do głównej gałęzi',
    statusType: 'merged',
    description:
      'Wkład w rozwój open-source’owego frameworka serwerowego SlipeServer dla Multi Theft Auto. Prace koncentrowały się na poprawie serializacji odpowiedzi ASE oraz mechanizmach raportowania liczby graczy.',
    details:
      'Implementacja obejmowała poprawki obsługi danych UTF-8, serializacji odpowiedzi, opcjonalną weryfikację liczby graczy per wrapper sieciowy oraz testy regresyjne. Zmiany uwzględniały również obsługę wielu wrapperów i współbieżny dostęp do reguł serwera.',
    technologies: [
      'C#',
      '.NET',
      'UDP',
      'Networking',
      'Unit Testing',
    ],
    link: 'https://github.com/mta-slipe/Slipe-Server/pull/588',
    linkLabel: 'Pull Request #588',
  },
]
