import { PrismaClient, ProfileType, Category, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.favorite.deleteMany();
  await prisma.review.deleteMany();
  await prisma.profileService.deleteMany();
  await prisma.service.deleteMany();
  await prisma.photo.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.business.deleteMany();
  await prisma.user.deleteMany();

  console.log('✨ Cleared existing data');

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      phone: '+420000000000',
      email: 'admin@erosko.cz',
      passwordHash: await bcrypt.hash('admin123', 10),
      role: UserRole.ADMIN,
    },
  });

  console.log('👤 Created admin user (admin@erosko.cz / admin123)');

  // Create Services - Professional escort services

  // SEX SERVICES (main category)
  const escortServices = await Promise.all([
    // Basic services
    prisma.service.create({ data: { name: 'Classic Sex', description: 'Category: Escort', icon: 'Heart', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Oral', description: 'Category: Escort', icon: 'Smile', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Oral Without Condom', description: 'Category: Escort', icon: 'AlertCircle', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Deep Throat', description: 'Category: Escort', icon: 'Circle', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Anal Sex', description: 'Category: Escort', icon: 'Circle', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: '69', description: 'Category: Escort', icon: 'Infinity', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Kissing', description: 'Category: Escort', icon: 'HeartHandshake', category: 'PRAKTIKY' } }),

    // Special services
    prisma.service.create({ data: { name: 'GFE', description: 'Category: Escort', icon: 'Sparkles', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Escort', description: 'Category: Escort', icon: 'Users', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Event Escort', description: 'Category: Escort', icon: 'Users2', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Striptease', description: 'Category: Escort', icon: 'Music', category: 'PRAKTIKY' } }),

    // Group and special
    prisma.service.create({ data: { name: 'Threesome', description: 'Category: Escort', icon: 'Users', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Foursome', description: 'Category: Escort', icon: 'Users', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Group Sex', description: 'Category: Escort', icon: 'Users', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Lesbian Show', description: 'Category: Escort', icon: 'Users2', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Rough Sex', description: 'Category: Escort', icon: 'Zap', category: 'PRAKTIKY' } }),

    // Additional practices
    prisma.service.create({ data: { name: 'Swallowing Cum', description: 'Category: Escort', icon: 'Droplet', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Cumshot in Mouth', description: 'Category: Escort', icon: 'Droplet', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Fingering', description: 'Category: Escort', icon: 'Hand', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Handjob', description: 'Category: Escort', icon: 'Hand', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Rimming', description: 'Category: Escort', icon: 'Circle', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Anal Licking', description: 'Category: Escort', icon: 'Circle', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Male Anal', description: 'Category: Escort', icon: 'Circle', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Squirt', description: 'Category: Escort', icon: 'Droplet', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Car Sex', description: 'Category: Escort', icon: 'Car', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Autoerotica', description: 'Category: Escort', icon: 'Sparkles', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Companion', description: 'Category: Escort', icon: 'Users', category: 'PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Lovers Asylum', description: 'Category: Escort', icon: 'Heart', category: 'PRAKTIKY' } }),
  ]);

  // MASSAGE SERVICES
  const massageServices = await Promise.all([
    prisma.service.create({ data: { name: 'Erotic Massage', description: 'Category: Massage', icon: 'Sparkles', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Tantric Massage', description: 'Category: Massage', icon: 'Flame', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Prostate Massage', description: 'Category: Massage', icon: 'Target', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Nuru Massage', description: 'Category: Massage', icon: 'Droplet', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Body-to-Body Massage', description: 'Category: Massage', icon: 'Users', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Couples Massage', description: 'Category: Massage', icon: 'Heart', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Penis Massage', description: 'Category: Massage', icon: 'Hand', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Pussycat Massage', description: 'Category: Massage', icon: 'Hand', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Soap Massage', description: 'Category: Massage', icon: 'Droplet', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Relaxation Massage', description: 'Category: Massage', icon: 'Wind', category: 'DRUHY_MASAZI' } }),
    prisma.service.create({ data: { name: 'Classic Massage', description: 'Category: Massage', icon: 'Hand', category: 'DRUHY_MASAZI' } }),
  ]);

  // BDSM SERVICES
  const bdsmServices = await Promise.all([
    prisma.service.create({ data: { name: 'BDSM', description: 'Category: BDSM', icon: 'Zap', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Dominance', description: 'Category: BDSM', icon: 'Crown', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Domina', description: 'Category: BDSM', icon: 'Crown', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Bondage', description: 'Category: BDSM', icon: 'Link', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Footjob', description: 'Category: BDSM', icon: 'Footprints', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Fisting', description: 'Category: BDSM', icon: 'Hand', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Facesitting', description: 'Category: BDSM', icon: 'User', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Femdom', description: 'Category: BDSM', icon: 'Crown', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Feminization', description: 'Category: BDSM', icon: 'Sparkles', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'S/M', description: 'Category: BDSM', icon: 'Zap', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Strap-on', description: 'Category: BDSM', icon: 'Circle', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Pegging', description: 'Category: BDSM', icon: 'Circle', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Piss', description: 'Category: BDSM', icon: 'Droplet', category: 'BDSM_PRAKTIKY' } }),
    prisma.service.create({ data: { name: 'Pissing', description: 'Category: BDSM', icon: 'Droplet', category: 'BDSM_PRAKTIKY' } }),
  ]);

  // EXTRA SERVICES FOR MASSAGE SALONS
  const extraServices = await Promise.all([
    // Basic facilities and services
    prisma.service.create({ data: { name: 'Shower', description: 'Shower available', icon: 'Droplet', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Private Shower', description: 'Private shower', icon: 'Droplet', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Jacuzzi', description: 'Hot tub', icon: 'Waves', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Sauna', description: 'Sauna available', icon: 'Flame', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Welcome Drink', description: 'Welcome beverage', icon: 'Wine', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Refreshments', description: 'Free refreshments', icon: 'Coffee', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Air Conditioning', description: 'Air conditioned rooms', icon: 'Wind', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'WiFi', description: 'Free WiFi', icon: 'Wifi', category: 'EXTRA_SLUZBY' } }),

    // Environment
    prisma.service.create({ data: { name: 'Discreet Environment', description: 'Discreet and private', icon: 'EyeOff', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Private Entrance', description: 'Discreet entry', icon: 'DoorOpen', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Parking', description: 'Parking available', icon: 'Car', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Private Parking', description: 'Private parking lot', icon: 'Car', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Wheelchair Access', description: 'Wheelchair accessible', icon: 'Accessibility', category: 'EXTRA_SLUZBY' } }),

    // Payment options
    prisma.service.create({ data: { name: 'Card Payment', description: 'Cards accepted', icon: 'CreditCard', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Cash', description: 'Cash payment', icon: 'Banknote', category: 'EXTRA_SLUZBY' } }),

    // Special services
    prisma.service.create({ data: { name: 'Four-Hand Massage', description: 'Massage by two masseuses', icon: 'Users', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Couple Massage', description: 'Massage for couples', icon: 'Heart', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'VIP Room', description: 'Luxury VIP room', icon: 'Crown', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Free Towels', description: 'Clean towels', icon: 'Shirt', category: 'EXTRA_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Hygiene Products', description: 'Cosmetics and hygiene', icon: 'Sparkles', category: 'EXTRA_SLUZBY' } }),
  ]);

  // ONLINE SERVICES
  const onlineServices = await Promise.all([
    // Video services
    prisma.service.create({ data: { name: 'Webcam/Video', description: 'Category: Online', icon: 'Video', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Webcam Show', description: 'Category: Online', icon: 'Video', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Live Cam Show', description: 'Category: Online', icon: 'Video', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Video Call Sex', description: 'Category: Online', icon: 'Video', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Custom Videos', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Custom Made Videos', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),

    // Phone services
    prisma.service.create({ data: { name: 'Phone Sex', description: 'Category: Online', icon: 'Phone', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Phone Sex Call', description: 'Category: Online', icon: 'Phone', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Audio Call', description: 'Category: Online', icon: 'Phone', category: 'ONLINE_SLUZBY' } }),

    // Photography
    prisma.service.create({ data: { name: 'Custom Photos', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Sexy Photos', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Nude Photos', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Feet Pics', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),

    // Chat and text services
    prisma.service.create({ data: { name: 'Sexting', description: 'Category: Online', icon: 'MessageCircle', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Online Chat', description: 'Category: Online', icon: 'MessagesSquare', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Dirty Talk', description: 'Category: Online', icon: 'MessageCircle', category: 'ONLINE_SLUZBY' } }),

    // Platforms and subscriptions
    prisma.service.create({ data: { name: 'OnlyFans', description: 'Category: Online', icon: 'Star', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Premium Snapchat', description: 'Category: Online', icon: 'Camera', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Private Instagram', description: 'Category: Online', icon: 'Instagram', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Telegram Premium', description: 'Category: Online', icon: 'Send', category: 'ONLINE_SLUZBY' } }),

    // Special online services
    prisma.service.create({ data: { name: 'Dick Rating', description: 'Category: Online', icon: 'Star', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Penis Rating', description: 'Category: Online', icon: 'Star', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Virtual Girlfriend', description: 'Category: Online', icon: 'Heart', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Virtual GFE', description: 'Category: Online', icon: 'Heart', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Online Dominance', description: 'Category: Online', icon: 'Crown', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'JOI (Jerk Off Instructions)', description: 'Category: Online', icon: 'Video', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'CEI (Cum Eating Instructions)', description: 'Category: Online', icon: 'Video', category: 'ONLINE_SLUZBY' } }),

    // Sales
    prisma.service.create({ data: { name: 'Used Underwear', description: 'Category: Online', icon: 'ShoppingBag', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Used Socks', description: 'Category: Online', icon: 'ShoppingBag', category: 'ONLINE_SLUZBY' } }),
    prisma.service.create({ data: { name: 'Selling Worn Items', description: 'Category: Online', icon: 'ShoppingBag', category: 'ONLINE_SLUZBY' } }),
  ]);

  const services = [...escortServices, ...massageServices, ...extraServices, ...bdsmServices, ...onlineServices];

  console.log(`✅ Created ${services.length} services (${escortServices.length} escort, ${massageServices.length} massage, ${extraServices.length} extra, ${bdsmServices.length} BDSM, ${onlineServices.length} online)`);

  console.log('🎉 Seed completed successfully!');
  console.log('📝 Note: No demo data created. Register users to add businesses and profiles.');
  return; // Don't create demo data

  // Czech cities
  const cities = ['Praha', 'Brno', 'Ostrava', 'Plzeň', 'Liberec', 'Olomouc', 'České Budějovice', 'Hradec Králové'];
  const names = ['Nikola', 'Petra', 'Kateřina', 'Veronika', 'Michaela', 'Tereza', 'Lucie', 'Barbora', 'Anna', 'Lenka'];

  // Create Profiles
  const profiles = [];
  for (let i = 0; i < 30; i++) {
    const city = cities[i % cities.length];
    const name = names[i % names.length];
    const categories = [Category.HOLKY_NA_SEX, Category.EROTICKE_MASERKY, Category.DOMINA, Category.DIGITALNI_SLUZBY];
    const category = categories[i % categories.length];
    const profileTypes = [ProfileType.SOLO, ProfileType.PRIVAT];
    const profileType = profileTypes[i % 2];

    const profile = await prisma.profile.create({
      data: {
        name,
        slug: `${name.toLowerCase()}-${city.toLowerCase()}-${i}`,
        age: 20 + (i % 15),
        description: `Profesionální ${category === Category.HOLKY_NA_SEX ? 'escort' : category === Category.EROTICKE_MASERKY ? 'masérka' : category === Category.DOMINA ? 'domina' : 'poskytovatelka online služeb'} v ${city}. Diskrétní a profesionální služby.`,
        phone: `+420 ${700 + i} ${String(i).padStart(3, '0')} ${String(i * 10).padStart(3, '0')}`,
        email: `${name.toLowerCase()}${i}@example.com`,
        city,
        location: `${city}, centrum`,
        profileType,
        category,
        height: 160 + (i % 20),
        weight: 50 + (i % 20),
        bust: ['85B', '90C', '75A', '95D'][i % 4],
        offersEscort: i % 3 === 0,
        travels: i % 2 === 0,
        verified: i % 2 === 0,
        isNew: i < 5,
        isPopular: i % 4 === 0,
        isOnline: i % 3 === 0,
        rating: 3 + Math.random() * 2,
        reviewCount: Math.floor(Math.random() * 50),
        viewCount: Math.floor(Math.random() * 1000),
        ownerId: adminUser.id,
      },
    });

    profiles.push(profile);

    // Add services to profile
    const profileServices = services.slice(0, 3 + (i % 3));
    for (const service of profileServices) {
      await prisma.profileService.create({
        data: {
          profileId: profile.id,
          serviceId: service.id,
        },
      });
    }
  }

  console.log(`✅ Created ${profiles.length} profiles`);

  // Create Businesses
  const businessNames = [
    'Salon Paradise',
    'Privát Venus',
    'Escort Elite',
    'Masáže Relax',
    'Studio Passion',
    'Privát Diamond'
  ];

  for (let i = 0; i < businessNames.length; i++) {
    const city = cities[i % cities.length];
    const name = businessNames[i];
    const profileTypes = [ProfileType.MASSAGE_SALON, ProfileType.PRIVAT, ProfileType.ESCORT_AGENCY];
    const profileType = profileTypes[i % 3];

    const business = await prisma.business.create({
      data: {
        name,
        slug: name.toLowerCase().replace(/\s+/g, '-'),
        description: `${name} nabízí prémiové služby v ${city}. Moderní prostředí, diskrétní přístup a profesionální personál.`,
        phone: `+420 ${600 + i} ${String(i).padStart(3, '0')} ${String(i * 11).padStart(3, '0')}`,
        email: `info@${name.toLowerCase().replace(/\s+/g, '')}.cz`,
        website: `https://www.${name.toLowerCase().replace(/\s+/g, '')}.cz`,
        address: `Ulice ${i+1}, ${city}`,
        city,
        profileType,
        verified: i % 2 === 0,
        isNew: i < 2,
        isPopular: i % 3 === 0,
        rating: 3.5 + Math.random() * 1.5,
        reviewCount: Math.floor(Math.random() * 100),
        viewCount: Math.floor(Math.random() * 2000),
        ownerId: adminUser.id,
      },
    });

    // Create profiles for each business
    for (let j = 0; j < 3; j++) {
      const profileName = names[(i * 3 + j) % names.length];
      await prisma.profile.create({
        data: {
          name: profileName,
          slug: `${profileName.toLowerCase()}-${name.toLowerCase().replace(/\s+/g, '-')}-${j}`,
          age: 21 + (j % 10),
          description: `${profileName} pracuje v ${name}. Profesionální přístup a diskrétnost zaručena.`,
          phone: business.phone,
          email: `${profileName.toLowerCase()}@${name.toLowerCase().replace(/\s+/g, '')}.cz`,
          city,
          location: business.address || city,
          profileType: business.profileType,
          category: Category.HOLKY_NA_SEX,
          height: 165 + (j % 15),
          weight: 52 + (j % 15),
          bust: ['85B', '90C', '75A'][j % 3],
          offersEscort: true,
          travels: j % 2 === 0,
          verified: true,
          isNew: i < 2,
          isPopular: i % 2 === 0,
          isOnline: j === 0,
          rating: 4 + Math.random(),
          reviewCount: Math.floor(Math.random() * 30),
          viewCount: Math.floor(Math.random() * 500),
          ownerId: adminUser.id,
          businessId: business.id,
        },
      });
    }
  }

  console.log(`✅ Created ${businessNames.length} businesses with their profiles`);

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
