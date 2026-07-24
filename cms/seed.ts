import { getPayload } from 'payload';
import configPromise from './src/payload.config';
import fs from 'fs';
import path from 'path';

async function seed() {
  const payload = await getPayload({ config: configPromise });

  console.log('Clearing existing projects and media...');
  await payload.delete({ collection: 'projects', where: {} });
  await payload.delete({ collection: 'media', where: {} });

  const projects = [
    {
      slug: 'silverlynx-technologies',
      title: 'THE SHIPPING KITE',
      category: 'Cargo & Shipment',
      date: '2024-05-31T00:00:00.000Z',
      result: 'Result: Eco-Friendly Cargo Solutions',
      description: 'Discover how High4Tech designed and developed a visually stunning, performance-driven website for The Shipping Kite, a cargo company dedicated to reducing carbon emissions, enhancing user experience, and setting a new standard in sustainable shipping technology.',
      clientCtaUrl: 'https://cargokite.com/',
      tags: [{ tag: 'Cargo' }, { tag: 'Eco-Friendly' }],
      services: [{ service: 'Web design' }, { service: 'Web development' }],
      imageUrl: 'https://framerusercontent.com/images/wi12hbrmznueMMY5HMtZSDZut5w.png'
    },
    {
      slug: 'evergreen-solutions',
      title: 'Driver Finder',
      category: 'Trucking App',
      date: '2024-08-08T00:00:00.000Z',
      result: 'Revolutionizing Trucking with Purpose:',
      description: 'Revolutionizing Trucking with Purpose: Driver Finder app helps connect truck drivers with loads easily.',
      clientCtaUrl: '#',
      tags: [{ tag: 'App' }, { tag: 'Trucking' }],
      services: [{ service: 'App design' }, { service: 'App development' }],
      imageUrl: 'https://framerusercontent.com/images/yXIIJuAK2Or5KdErLv4LgtCqhec.png'
    },
    {
      slug: 'echostream-entertainment',
      title: 'ReelyAI',
      category: 'Generative AI App',
      date: '2024-06-20T00:00:00.000Z',
      result: 'Revolutionizing Video Creation with AI',
      description: 'Revolutionizing Video Creation with AI. ReelyAI makes video generation fast and accessible.',
      clientCtaUrl: '#',
      tags: [{ tag: 'AI' }, { tag: 'Video' }],
      services: [{ service: 'UI/UX design' }],
      imageUrl: 'https://framerusercontent.com/images/nCWSnDrmnUId79vRs88ArlC6208.jpg'
    },
    {
      slug: 'pulsetech-innovations',
      title: 'Thinkem',
      category: 'Meditation App',
      date: '2024-07-13T00:00:00.000Z',
      result: 'Your Personal Therapist and Thought Partner',
      description: 'Your Personal Therapist and Thought Partner. Thinkem is a meditation app designed for mental clarity.',
      clientCtaUrl: '#',
      tags: [{ tag: 'Meditation' }, { tag: 'Health' }],
      services: [{ service: 'App design' }, { service: 'Product strategy' }],
      imageUrl: 'https://framerusercontent.com/images/dvZ8en6FUssveywec4LvKwV0x1A.jpg'
    }
  ];

  for (const project of projects) {
    try {
      console.log(`Downloading image for ${project.title}...`);
      const response = await fetch(project.imageUrl);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      console.log(`Uploading media for ${project.title}...`);
      const media = await payload.create({
        collection: 'media',
        data: { alt: project.title },
        file: {
          data: buffer,
          mimetype: project.imageUrl.endsWith('.png') ? 'image/png' : 'image/jpeg',
          name: `${project.slug}${project.imageUrl.endsWith('.png') ? '.png' : '.jpg'}`,
          size: buffer.byteLength,
        }
      });

      console.log(`Creating project ${project.title}...`);
      await payload.create({
        collection: 'projects',
        data: {
          title: project.title,
          slug: project.slug,
          category: project.category,
          date: project.date,
          result: project.result,
          description: project.description,
          clientCtaUrl: project.clientCtaUrl,
          tags: project.tags,
          services: project.services,
          imageUrl: media.id,
        }
      });
      console.log(`Successfully created ${project.title}`);
    } catch (err) {
      console.error(`Failed to create ${project.title}:`, err);
    }
  }

  console.log('Seeding complete!');
  process.exit(0);
}

seed().catch(console.error);
