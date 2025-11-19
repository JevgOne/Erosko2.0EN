import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const searchTags = [
  // Age categories
  { slug: 'studentky-na-sex', label: 'Student Girls', description: 'Young students aged 18-22', category: 'age', order: 1 },
  { slug: 'mladé-holky', label: 'Young Girls', description: 'Girls aged 18-25', category: 'age', order: 2 },
  { slug: 'holky-25-30-let', label: 'Girls 25-30', description: 'Experienced girls in their prime', category: 'age', order: 3 },
  { slug: 'zralé-ženy', label: 'Mature Women', description: 'Women aged 30-40', category: 'age', order: 4 },
  { slug: 'milf', label: 'MILF', description: 'Mature sexy moms 40+', category: 'age', order: 5 },
  { slug: 'cougar', label: 'Cougar', description: 'Older women preferring younger men', category: 'age', order: 6 },

  // Hair color
  { slug: 'blondýnky-na-sex', label: 'Blonde Girls', description: 'Beautiful blonde escorts', category: 'hair', order: 1 },
  { slug: 'brunety-na-sex', label: 'Brunette Girls', description: 'Gorgeous brunettes', category: 'hair', order: 2 },
  { slug: 'zrzky-na-sex', label: 'Redheads', description: 'Sexy redhead girls', category: 'hair', order: 3 },
  { slug: 'černovlásky', label: 'Black-Haired', description: 'Girls with black hair', category: 'hair', order: 4 },

  // Body type and appearance
  { slug: 'holky-se-silikony', label: 'Girls with Implants', description: 'Enhanced breasts', category: 'body', order: 1 },
  { slug: 'přírodní-prsa', label: 'Natural Breasts', description: 'All-natural girls', category: 'body', order: 2 },
  { slug: 'velká-prsa', label: 'Big Breasts', description: 'Girls with large breasts', category: 'body', order: 3 },
  { slug: 'malá-prsa', label: 'Small Breasts', description: 'Girls with small breasts', category: 'body', order: 4 },
  { slug: 'atletické-holky', label: 'Athletic Girls', description: 'Fit and toned bodies', category: 'body', order: 5 },
  { slug: 'štíhlé-holky', label: 'Slim Girls', description: 'Slim and petite', category: 'body', order: 6 },
  { slug: 'bbw', label: 'BBW', description: 'Big Beautiful Women', category: 'body', order: 7 },
  { slug: 'holky-s-tetováním', label: 'Tattooed Girls', description: 'Tattooed beauties', category: 'body', order: 8 },
  { slug: 'holky-s-piercingem', label: 'Pierced Girls', description: 'With piercings', category: 'body', order: 9 },

  // Nationality
  { slug: 'české-holky', label: 'Czech Girls', description: 'Local Czech beauties', category: 'nationality', order: 1 },
  { slug: 'slovenky', label: 'Slovak Girls', description: 'Girls from Slovakia', category: 'nationality', order: 2 },
  { slug: 'rusky', label: 'Russian Girls', description: 'Russian escorts', category: 'nationality', order: 3 },
  { slug: 'ukrajinky', label: 'Ukrainian Girls', description: 'Girls from Ukraine', category: 'nationality', order: 4 },
  { slug: 'polky', label: 'Polish Girls', description: 'Polish beauties', category: 'nationality', order: 5 },
  { slug: 'rumunky', label: 'Romanian Girls', description: 'Romanian escorts', category: 'nationality', order: 6 },
  { slug: 'latinas', label: 'Latinas', description: 'Latin American girls', category: 'nationality', order: 7 },
  { slug: 'asiatky', label: 'Asian Girls', description: 'Asian escorts', category: 'nationality', order: 8 },
  { slug: 'černošky', label: 'Black Girls', description: 'African and Afro-American beauties', category: 'nationality', order: 9 },

  // Special categories
  { slug: 'vip-escort', label: 'VIP Escort', description: 'Premium exclusive escorts', category: 'special', order: 1 },
  { slug: 'amatérky', label: 'Amateurs', description: 'Amateur girls next door', category: 'special', order: 2 },
  { slug: 'pornohvězdy', label: 'Pornstars', description: 'Professional adult performers', category: 'special', order: 3 },
  { slug: 'squirting', label: 'Squirting', description: 'Girls who squirt', category: 'special', order: 4 },
  { slug: 'bisexuální', label: 'Bisexual', description: 'Bisexual girls', category: 'special', order: 5 },
  { slug: 'lesbičky', label: 'Lesbians', description: 'Girls offering lesbian services', category: 'special', order: 6 },
  { slug: 'trans', label: 'Trans', description: 'Transgender escorts', category: 'special', order: 7 },
  { slug: 'páry', label: 'Couples', description: 'Couples offering services', category: 'special', order: 8 },

  // Cities
  { slug: 'praha', label: 'Prague', description: 'Escorts in Prague', category: 'city', order: 1 },
  { slug: 'brno', label: 'Brno', description: 'Escorts in Brno', category: 'city', order: 2 },
  { slug: 'ostrava', label: 'Ostrava', description: 'Escorts in Ostrava', category: 'city', order: 3 },
  { slug: 'plzen', label: 'Pilsen', description: 'Escorts in Pilsen', category: 'city', order: 4 },
  { slug: 'liberec', label: 'Liberec', description: 'Escorts in Liberec', category: 'city', order: 5 },
  { slug: 'olomouc', label: 'Olomouc', description: 'Escorts in Olomouc', category: 'city', order: 6 },
  { slug: 'ceske-budejovice', label: 'České Budějovice', description: 'Escorts in České Budějovice', category: 'city', order: 7 },
  { slug: 'hradec-kralove', label: 'Hradec Králové', description: 'Escorts in Hradec Králové', category: 'city', order: 8 },
  { slug: 'usti-nad-labem', label: 'Ústí nad Labem', description: 'Escorts in Ústí nad Labem', category: 'city', order: 9 },
  { slug: 'pardubice', label: 'Pardubice', description: 'Escorts in Pardubice', category: 'city', order: 10 },
  { slug: 'karlovy-vary', label: 'Karlovy Vary', description: 'Escorts in Karlovy Vary', category: 'city', order: 11 },
  { slug: 'zlin', label: 'Zlín', description: 'Escorts in Zlín', category: 'city', order: 12 },

  // Services (frequently searched)
  { slug: 'gfe', label: 'GFE', description: 'Girlfriend Experience', category: 'service', order: 1 },
  { slug: 'analni-sex', label: 'Anal Sex', description: 'Anal services available', category: 'service', order: 2 },
  { slug: 'oralni-bez-kondomu', label: 'Oral Without Condom', description: 'Oral sex without condom', category: 'service', order: 3 },
  { slug: 'eroticka-masaz', label: 'Erotic Massage', description: 'Erotic massages', category: 'service', order: 4 },
  { slug: 'striptyz', label: 'Striptease', description: 'Striptease and erotic dances', category: 'service', order: 5 },
  { slug: 'bdsm', label: 'BDSM', description: 'BDSM and bondage services', category: 'service', order: 6 },
  { slug: 'tantricka-masaz', label: 'Tantric Massage', description: 'Tantric massages', category: 'service', order: 7 },
  { slug: 'golden-shower', label: 'Golden Shower', description: 'Golden shower services', category: 'service', order: 8 },
  { slug: 'foot-fetish', label: 'Foot Fetish', description: 'Foot fetish services', category: 'service', order: 9 },
  { slug: 'deepthroat', label: 'Deepthroat', description: 'Deep oral services', category: 'service', order: 10 },
  { slug: 'sex-na-verejnosti', label: 'Public Sex', description: 'Outdoor and public sex', category: 'service', order: 11 },
  { slug: 'trojka', label: 'Threesome', description: 'Threesome and group sex', category: 'service', order: 12 },
];

async function main() {
  console.log('🌱 Seeding search tags...');

  for (const tag of searchTags) {
    await prisma.searchTag.upsert({
      where: { slug: tag.slug },
      update: tag,
      create: tag,
    });
  }

  console.log(`✅ Created/updated ${searchTags.length} search tags`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
