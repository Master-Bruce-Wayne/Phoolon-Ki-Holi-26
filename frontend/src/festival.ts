export const festival = {
  date: '15 January 2027',
  weekday: 'Friday',
  organiser: 'Mohalla Samiti Yuvak Vrind',
  instagram: 'https://www.instagram.com/mohallasamity/',
  youtube: 'https://www.youtube.com/@MohallaSamitiYuvakVrind',
  community: 'https://chat.whatsapp.com/ClnUhRFLkovKc2xvpeLY3L',
}
export const team = [
  { name: 'Kishan Agarwal', phone: '919331844389' },
  { name: 'Sunil Singhi', phone: '919830577308' },
  { name: 'Govind Chokhani', phone: '919123356428' },
]
export function messageOrganiser(message: string) {
  return (
    'https://wa.me/' + team[0].phone + '?text=' + encodeURIComponent(message)
  )
}
export const photos = [
  {
    slug: 'flower-offering',
    title: 'Laddu Gopal in bloom',
    alt: 'Flower-covered idols arranged inside the colourful festival pavilion',
  },
  {
    slug: 'shyam-shrine',
    title: 'The floral shrine',
    alt: 'Illuminated shrine framed by peacocks and fresh flowers',
  },
  {
    slug: 'festival-family',
    title: 'Faces of the festival',
    alt: 'Festival participants gathered for a group photograph beneath the floral entrance',
  },
  {
    slug: 'evening-gathering',
    title: 'An evening in Howrah',
    alt: 'Visitors walking between flower-lined displays at the evening celebration',
  },
  {
    slug: 'flower-court',
    title: 'Petals for Gopal',
    alt: 'An offering of Laddu Gopal idols encircled by pink and white blooms',
  },
  {
    slug: 'petal-canopy',
    title: 'A carpet of marigolds',
    alt: 'Golden petals covering a display of Laddu Gopal idols',
  },
]
export const photoSrc = (slug: string) => '/images/' + slug + '.webp'
