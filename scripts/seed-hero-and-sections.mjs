/* global console */
import { getCliClient } from 'sanity/cli'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const client = getCliClient({ apiVersion: '2024-01-01', useCdn: false })

const dirname = path.dirname(fileURLToPath(import.meta.url))
const publicHeroDir = path.resolve(dirname, '../../real-estate/public/hero-section')

async function uploadImage(filename, alt) {
  const filePath = path.join(publicHeroDir, filename)
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing image file: ${filePath}`)
  }
  const asset = await client.assets.upload('image', fs.createReadStream(filePath), {
    filename,
    contentType: 'image/jpeg',
  })
  return {
    _type: 'image',
    alt,
    asset: {
      _type: 'reference',
      _ref: asset._id,
    },
  }
}

async function run() {
  console.log('Uploading 11 HD architectural images to Sanity...')

  const [
    heroMorning,
    heroNight,
    brandIntro,
    archStreet,
    archAerial,
    archNeighbourhood,
    aboutHero,
    propertiesHero,
    servicesHero,
    galleryHero,
    contactHero,
  ] = await Promise.all([
    uploadImage('gh-villa-morning.jpg', 'Contemporary Green Homes villa in golden morning sunlight'),
    uploadImage('gh-villa-night.jpg', 'Contemporary Green Homes villa in evening light with warm glowing windows'),
    uploadImage('gh-brand-intro.jpg', 'Sun-dappled South Indian tropical courtyard and covered teak-and-granite verandah'),
    uploadImage('gh-arch-street.jpg', 'Street view architectural visualisation of a contemporary Green Homes villa'),
    uploadImage('gh-arch-aerial.jpg', 'Aerial view architectural visualisation of a contemporary Green Homes villa'),
    uploadImage('gh-arch-neighbourhood.jpg', 'Neighbourhood architectural visualisation of a green residential enclave'),
    uploadImage('gh-hero-about.jpg', 'Tree-lined Chennai residential avenue in golden morning light'),
    uploadImage('gh-hero-properties.jpg', 'Elevated wide-angle view of a gated South Indian villa community'),
    uploadImage('gh-hero-services.jpg', 'Architectural studio desk with floor plans, material samples, and garden view'),
    uploadImage('gh-hero-work.jpg', 'Completed contemporary luxury residence at dusk with courtyard water reflections'),
    uploadImage('gh-hero-contact.jpg', 'Sunlit architectural consultation lounge opening onto a tropical courtyard'),
  ])

  const existingHome = await client.fetch(`*[_type == "homePage"][0]{_id}`)
  const homeId = existingHome?._id || 'homePage'
  await client.createIfNotExists({ _id: homeId, _type: 'homePage' })
  await client
    .patch(homeId)
    .set({
      heroEyebrow: 'Green Homes — Property Services & Construction',
      heroHeadline: 'Where Your Dream\nFinds Its Address.',
      heroDescription:
        'Discover thoughtfully designed properties and exceptional real estate services that bring your vision of home to life.',
      heroImage: heroMorning,
      heroNightImage: heroNight,
      introTitle: 'More Than Property. A Place to Belong.',
      introBody:
        'Green Homes brings property services and construction together, helping you navigate land, planning, design, and building with one clear point of contact. Every conversation starts with your requirements—not a predetermined answer.',
      introImage: brandIntro,
      architecturalViews: [
        { _key: 'street-view', label: 'Street view', image: archStreet },
        { _key: 'aerial-view', label: 'Aerial view', image: archAerial },
        { _key: 'neighbourhood', label: 'Neighbourhood', image: archNeighbourhood },
      ],
    })
    .commit()
  console.log(`Updated homePage (${homeId})`)

  const existingAbout = await client.fetch(`*[_type == "aboutPage"][0]{_id}`)
  const aboutId = existingAbout?._id || 'aboutPage'
  await client.createIfNotExists({ _id: aboutId, _type: 'aboutPage' })
  await client
    .patch(aboutId)
    .set({
      heroTitle: 'A more considered way to find and build home.',
      heroDescription:
        'Green Homes brings property services and construction together for buyers, landowners, and home builders in Guduvanchery and Chennai.',
      heroImage: aboutHero,
      storyImage: brandIntro,
    })
    .commit()
  console.log(`Updated aboutPage (${aboutId})`)

  const existingSettings = await client.fetch(`*[_type == "siteSettings"][0]{_id}`)
  const settingsId = existingSettings?._id || 'siteSettings'
  await client.createIfNotExists({ _id: settingsId, _type: 'siteSettings' })
  await client
    .patch(settingsId)
    .set({
      title: 'Green Homes',
      propertiesHeroImage: propertiesHero,
      servicesHeroImage: servicesHero,
      galleryHeroImage: galleryHero,
      contactHeroImage: contactHero,
    })
    .commit()
  console.log(`Updated siteSettings (${settingsId})`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
