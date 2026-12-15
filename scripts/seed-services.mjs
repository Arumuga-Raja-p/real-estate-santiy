/* global console */
import { getCliClient } from 'sanity/cli'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const client = getCliClient({ apiVersion: '2024-01-01', useCdn: false })

const dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(dirname, 'service-images')

const services = [
  {
    slug: 'layout-plans',
    title: 'Layout Plans',
    heading: 'Space, organised around everyday life.',
    description: 'Optimized layout plans for residential or commercial projects to support practical space utilization.',
    detail: 'Green Homes prepares layout drawings that organise rooms, circulation, and usable zones into a clear plan for discussion and further project development.',
    features: ['2D Layout', 'Zone Planning', 'Space Management'],
    icon: 'layout',
    imageAlt: 'Illustrative floor plan drawing for layout planning services',
  },
  {
    slug: 'approval-drawings',
    title: 'Approval Drawings',
    heading: 'Clear drawings for the approval process.',
    description: 'Sanctioned drawing support for building permissions with attention to accuracy and applicable requirements.',
    detail: 'Receive drawing and documentation support for the relevant approval workflow, with project requirements clarified before submission.',
    features: ['DTP Drawing', 'Authority Standards', 'Plan Approval'],
    icon: 'approval',
    imageAlt: 'Approval drawing sheets with a checked seal',
  },
  {
    slug: 'home-3d-elevations',
    title: 'Home 3D Elevations',
    heading: 'See the exterior before you build it.',
    description: 'Visualize your home with 3D elevation renderings before construction begins.',
    detail: 'Exterior visualisations help you review massing, finishes, colours, and material combinations before making construction decisions.',
    features: ['Exterior Design', 'Multiple Views', 'Color & Texture Mapping'],
    icon: 'home',
    imageAlt: 'Illustrative 3D exterior elevation of a modern home',
  },
  {
    slug: 'bank-loan-sanctions',
    title: 'Bank Loan Sanctions',
    heading: 'Documentation support for your loan application.',
    description: 'Support for documentation and application follow-up for housing or construction loans.',
    detail: 'Green Homes assists with the property and construction documents required for a loan application. Approval and terms remain subject to the lender’s assessment.',
    features: ['Document Preparation', 'Estimate Submission', 'Follow-ups'],
    icon: 'loan',
    imageAlt: 'Home loan document set with checklist and rupee coins',
  },
  {
    slug: 'building-construction',
    title: 'Building Construction',
    heading: 'From foundation to finishing details.',
    description: 'Construction coordination across the key stages of your residential building project.',
    detail: 'Discuss your plan, scope, materials, and construction requirements with a team that can coordinate the work from site preparation through finishing.',
    features: ['Masonry', 'Electrical Work', 'Interior Finish'],
    icon: 'construction',
    imageAlt: 'Illustrative building construction site with crane and structure',
  },
  {
    slug: 'estimating-cost-of-plan',
    title: 'Estimating & Cost of Plan',
    heading: 'Understand the cost before committing.',
    description: 'Budget planning with a detailed review of construction plans and estimated work requirements.',
    detail: 'A plan-based estimate brings materials, labour, and budget considerations into one clearer conversation before work begins.',
    features: ['Material Estimate', 'Labor Costing', 'Budget Planning'],
    icon: 'estimate',
    imageAlt: 'Cost estimate summary sheet with calculator and rupee coins',
  },
  {
    slug: 'plotting',
    title: 'Plotting',
    heading: 'Land, thoughtfully organised.',
    description: 'Land plotting services with demarcation and planning for residential layouts.',
    detail: 'From plot boundaries to access and utility considerations, Green Homes helps organise land into a legible residential layout.',
    features: ['Boundary Setup', 'Subdivision Layout', 'Utility Planning'],
    icon: 'plot',
    imageAlt: 'Plot layout and land demarcation plan with survey instrument',
  },
  {
    slug: 'online-patta-applying',
    title: 'Online Patta Applying',
    heading: 'Guided support for land records.',
    description: 'Apply for patta and land documents online with guided support and document checks.',
    detail: 'Get assistance preparing the required information and navigating the online patta application process for your land records.',
    features: ['E-Patta Form', 'Land Record Access', 'Submission Tracking'],
    icon: 'patta',
    imageAlt: 'Laptop showing an online patta application form with land parcel map',
  },
]

for (const [index, service] of services.entries()) {
  const imagePath = path.join(imagesDir, `${service.slug}.jpg`)
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Missing service image: ${imagePath}`)
  }

  const asset = await client.assets.upload('image', fs.createReadStream(imagePath), {
    filename: `${service.slug}.jpg`,
    title: service.imageAlt,
  })

  const doc = {
    _id: `service-${service.slug}`,
    _type: 'service',
    verified: true,
    title: service.title,
    slug: { _type: 'slug', current: service.slug },
    heading: service.heading,
    description: service.description,
    detail: service.detail,
    features: service.features,
    icon: service.icon,
    image: {
      _type: 'image',
      asset: { _type: 'reference', _ref: asset._id },
      alt: service.imageAlt,
    },
    order: index + 1,
  }

  const result = await client.createOrReplace(doc)
  console.log(`seeded ${result._id} with image ${asset._id}`)
}

const count = await client.fetch('count(*[_type == "service" && verified == true])')
console.log(`verified service documents: ${count}`)
