import {at, createIfNotExists, defineMigration, patch, setIfMissing} from 'sanity/migrate'

const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.1525970129046!2d80.0656730751205!3d12.833414087469428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f7fad02d1cab%3A0x6a72cf4412509946!2sGreen%20Homes!5e0!3m2!1sen!2sin!4v1753284330618!5m2!1sen!2sin'
const mapDirectionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Green%20Homes%20Guduvanchery'

const contactCards = [
  {
    _key: 'office',
    type: 'office',
    title: 'Visit Our Office',
    details: [
      'No:15, Govindarajapuram 2nd street',
      'Nellikappam Road, Guduvanchery',
      'Chennai - 603 202',
    ],
    actionLabel: 'Get Directions',
    actionLink: mapDirectionsUrl,
    embedUrl: mapEmbedUrl,
  },
  {
    _key: 'phone',
    type: 'phone',
    title: 'Call Us',
    details: ['+91-9543326699', '+91-9841886699'],
    actionLabel: 'Call Now',
    actionLink: 'tel:+919543326699',
  },
  {
    _key: 'email',
    type: 'email',
    title: 'Email Us',
    details: ['ramesh@greenhomesproperty.com'],
    actionLabel: 'Send Email',
    actionLink: 'mailto:ramesh@greenhomesproperty.com',
  },
  {
    _key: 'hours',
    type: 'hours',
    title: 'Business Hours',
    details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: 10:00 AM - 4:00 PM'],
    actionLabel: 'Schedule Visit',
    actionLink: '/contact?type=site-visit',
  },
]

export default defineMigration({
  title: 'Seed contact page CMS data',
  async *migrate() {
    yield createIfNotExists({
      _id: 'contactPage',
      _type: 'contactPage',
    })

    yield patch('contactPage', [at('contactCards', setIfMissing(contactCards))])
  },
})
