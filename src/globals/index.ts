import type { Field, GlobalConfig } from 'payload'
import { heroGroup, iconField, img, lt, lta, paragraphs } from '../fields/helpers'
import { revalidateAfterChange } from '../hooks/revalidate'

const common = (slug: string, label: string, group: string, fields: Field[], description?: string): GlobalConfig => ({
  slug,
  label,
  admin: { group, description },
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange] },
  fields,
})

const linkFields: Field[] = [
  lt('label', 'Нэр', { required: true }),
  {
    name: 'type',
    label: 'Холбоосын төрөл',
    type: 'radio',
    defaultValue: 'path',
    options: [
      { label: 'Сайтын хаяг', value: 'path' },
      { label: 'Нэмэлт хуудас', value: 'page' },
      { label: 'Гадаад холбоос', value: 'external' },
    ],
    admin: { layout: 'horizontal' },
  },
  {
    name: 'path',
    label: 'Хаяг (жишээ: /products, /news, #services)',
    type: 'text',
    admin: { condition: (_, s) => s?.type === 'path' },
  },
  {
    name: 'page',
    label: 'Хуудас',
    type: 'relationship',
    relationTo: 'pages',
    admin: { condition: (_, s) => s?.type === 'page' },
  },
  {
    name: 'url',
    label: 'URL (https://...)',
    type: 'text',
    admin: { condition: (_, s) => s?.type === 'external' },
  },
  { name: 'newTab', label: 'Шинэ цонхонд нээх', type: 'checkbox', defaultValue: false },
]

export const Navigation = common(
  'navigation',
  'Цэс',
  'Тохиргоо',
  [
    {
      name: 'items',
      label: 'Толгой цэс',
      type: 'array',
      labels: { singular: 'Цэсний мөр', plural: 'Цэсний мөрүүд' },
      admin: { description: 'Чирж байрыг нь сольж болно.' },
      fields: linkFields,
    },
    {
      name: 'footerItems',
      label: 'Хөлийн цэс',
      type: 'array',
      labels: { singular: 'Холбоос', plural: 'Холбоосууд' },
      fields: linkFields,
    },
  ],
  'Сайтын дээд болон доод цэсийг эндээс засна.',
)

export const SiteSettings = common('settings', 'Сайтын тохиргоо', 'Тохиргоо', [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'Брэнд',
        fields: [
          img('logo', 'Лого (хэл бүрээр өөр байж болно)', { localized: true }),
          img('logoMark', 'Жижиг лого (ачаалах дэлгэц)'),
          lta('brandSub', 'Логоны дэргэдэх бичиг'),
          lt('metaTitle', 'Хөтчийн гарчиг (SEO)'),
          lta('metaDescription', 'SEO тайлбар'),
        ],
      },
      {
        label: 'Холбоо барих',
        fields: [
          lta('address', 'Хаяг'),
          { name: 'phone', label: 'Утас (харагдах)', type: 'text' },
          { name: 'phoneHref', label: 'Утас (залгах, зай зураасгүй)', type: 'text' },
          { name: 'email', label: 'И-мэйл', type: 'email' },
          { name: 'facebookUrl', label: 'Facebook хуудас', type: 'text' },
          { name: 'messengerUrl', label: 'Messenger холбоос', type: 'text' },
          { name: 'facebookPageId', label: 'Facebook page ID (чат виджет)', type: 'text' },
          lt('addressLabel', '"Хаяг" бичиг'),
          lt('phoneLabel', '"Утас" бичиг'),
          lt('emailLabel', '"И-мэйл" бичиг'),
          lt('facebookLabel', 'Facebook холбоосын бичиг'),
          lt('messengerLabel', 'Messenger холбоосын бичиг'),
          lt('contactHeading', 'Холбоо барих хэсгийн гарчиг'),
          lta('contactLede', 'Холбоо барих хэсгийн тайлбар'),
          lt('emailButton', '"И-мэйл илгээх" товч'),
        ],
      },
      {
        label: 'Хөл хэсэг',
        fields: [
          img('membershipLogo', 'Гишүүнчлэлийн лого'),
          lt('membershipLabel', 'Гишүүнчлэл гарчиг'),
          lta('membershipText', 'Гишүүнчлэл текст'),
          lt('copyright', 'Copyright мөр'),
        ],
      },
      {
        label: 'Харилцагчид',
        fields: [
          {
            name: 'clients',
            label: 'Харилцагч байгууллагууд (лого)',
            type: 'array',
            labels: { singular: 'Харилцагч', plural: 'Харилцагчид' },
            fields: [
              lt('name', 'Нэр', { required: true }),
              img('logoLight', 'Цагаан лого (бараан дэвсгэрт)'),
              img('logoColour', 'Өнгөт лого'),
            ],
          },
        ],
      },
    ],
  },
])

export const HomePage = common('home', 'Нүүр хуудас', 'Хуудсууд', [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'Hero',
        fields: [
          lt('heroKicker', 'Жижиг гарчиг'),
          lta('heroTitle', 'Гарчиг', { required: true }),
          lta('heroSub', 'Дэд гарчиг'),
          lt('heroCta', 'Товчны бичиг'),
          { name: 'heroCtaHref', label: 'Товчны холбоос', type: 'text', defaultValue: '#contact' },
          img('heroVideo', 'Арын бичлэг (webm/mp4, хоосон бол анхны бичлэг)'),
          {
            name: 'heroStats',
            label: 'Тоон үзүүлэлтүүд',
            type: 'array',
            maxRows: 6,
            fields: [
              { name: 'value', label: 'Тоо', type: 'number', required: true },
              { name: 'suffix', label: 'Төгсгөл (+, % гэх мэт)', type: 'text' },
              lt('label', 'Бичиг'),
            ],
          },
          lt('clientsCaption', 'Харилцагчдын лого дээрх бичиг'),
        ],
      },
      {
        label: 'Танилцуулга',
        fields: [
          {
            name: 'statementLines',
            label: 'Том мөрүүд',
            type: 'array',
            fields: [lt('text', 'Текст', { required: true })],
          },
          lta('statementLede', 'Тайлбар'),
          {
            name: 'statementCards',
            label: 'Картууд',
            type: 'array',
            maxRows: 3,
            fields: [
              lt('category', 'Ангилал'),
              lt('heading', 'Гарчиг'),
              lta('desc', 'Тайлбар'),
              { name: 'href', label: 'Холбоос (/products гэх мэт)', type: 'text' },
              img('image', 'Зураг'),
            ],
          },
        ],
      },
      {
        label: 'Үйл ажиллагаа',
        fields: [
          lt('servicesHeading', 'Гарчиг'),
          lta('servicesIntro', 'Тайлбар'),
          {
            name: 'services',
            label: 'Чиглэлүүд',
            type: 'array',
            fields: [lt('heading', 'Гарчиг', { required: true }), lta('body', 'Тайлбар'), img('image', 'Зураг')],
          },
        ],
      },
      {
        label: 'Баг',
        fields: [
          lt('teamHeading', 'Гарчиг'),
          lta('teamIntro', 'Тайлбар'),
          {
            name: 'director',
            label: 'Удирдлага',
            type: 'group',
            fields: [lt('name', 'Нэр'), lt('role', 'Албан тушаал'), lta('bio', 'Тайлбар'), img('photo', 'Зураг')],
          },
          lta('teamHighlight', 'Онцлох бичиг'),
          lt('consultantsHeading', 'Зөвлөхүүдийн гарчиг'),
          {
            name: 'consultants',
            label: 'Зөвлөхүүд',
            type: 'array',
            fields: [lt('name', 'Нэр', { required: true }), lta('title', 'Мэргэжил')],
          },
        ],
      },
      {
        label: 'Мэдээ',
        fields: [
          { name: 'showNews', label: 'Нүүр хуудсанд сүүлийн мэдээг харуулах', type: 'checkbox', defaultValue: true },
          lt('newsHeading', 'Гарчиг'),
          lta('newsIntro', 'Тайлбар'),
        ],
      },
    ],
  },
])

export const ProductsPage = common('products-page', 'Бүтээгдэхүүн хуудас', 'Хуудсууд', [
  heroGroup(),
  lt('packageHeading', 'Багц гарчиг'),
  lta('packageLead', 'Багц тайлбар'),
  {
    name: 'packageItems',
    label: 'Багцад багтах зүйлс',
    type: 'array',
    fields: [iconField(), lt('title', 'Гарчиг'), lta('body', 'Тайлбар')],
  },
  lt('packageCta', 'Товчны бичиг'),
  { name: 'packageCtaHref', label: 'Товчны холбоос', type: 'text', defaultValue: '/fodder' },
  lt('chipAll', 'Шүүлтүүр: Бүгд'),
  lt('chipFeed', 'Шүүлтүүр: Тэжээл'),
  lt('chipSeed', 'Шүүлтүүр: Үр'),
  lt('backLabel', 'Буцах холбоосын бичиг'),
  lt('quoteLabel', '"Санал авах" товч'),
])

export const FodderPage = common('fodder', 'Тэжээл тарьяа хуудас', 'Хуудсууд', [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'Толгой, тоо',
        fields: [
          heroGroup(),
          lt('statFigure', 'Том тоо'),
          lt('statLabel', 'Том тооны бичиг'),
          lta('statSupporting', 'Тайлбар'),
          { name: 'statRow', label: 'Жижиг тоонууд', type: 'array', fields: [lt('value', 'Тоо'), lt('label', 'Бичиг')] },
        ],
      },
      {
        label: 'Танилцуулга',
        fields: [lt('aboutHeading', 'Гарчиг'), paragraphs('aboutParagraphs', 'Текст'), lta('quote', 'Ишлэл')],
      },
      {
        label: 'Таримал',
        fields: [
          lt('cropsHeading', 'Гарчиг'),
          lta('cropsIntro', 'Тайлбар'),
          { name: 'crops', label: 'Таримлууд', type: 'array', fields: [lt('name', 'Нэр'), lta('body', 'Тайлбар'), img('image', 'Зураг')] },
        ],
      },
      {
        label: 'Анхаарах, дараалал',
        fields: [
          lt('watchHeading', 'Анхаарах зүйлсийн гарчиг'),
          { name: 'watchItems', label: 'Анхаарах зүйлс', type: 'array', fields: [iconField(), lt('title', 'Гарчиг'), lta('body', 'Тайлбар')] },
          lt('stepsHeading', 'Дарааллын гарчиг'),
          { name: 'steps', label: 'Алхмууд', type: 'array', fields: [lta('body', 'Тайлбар'), img('image', 'Зураг')] },
        ],
      },
      {
        label: 'Видео',
        fields: [
          lt('videosHeading', 'Гарчиг'),
          lta('videosIntro', 'Тайлбар'),
          {
            name: 'videos',
            label: 'YouTube бичлэгүүд',
            type: 'array',
            fields: [lt('title', 'Гарчиг'), { name: 'youtubeId', label: 'YouTube ID (watch?v=XXXX дахь XXXX)', type: 'text', required: true }],
          },
          lt('channelLabel', 'Сувгийн холбоосын бичиг'),
          { name: 'channelUrl', label: 'YouTube сувгийн хаяг', type: 'text' },
          lt('contactHeading', 'Доод холбоо барих хэсгийн гарчиг'),
        ],
      },
    ],
  },
])

const prose = (name: string, label: string): Field => ({
  name,
  label,
  type: 'group',
  fields: [lt('heading', 'Гарчиг'), paragraphs('paragraphs', 'Текст')],
})

export const Cop17Page = common('cop17', 'COP17 хуудас', 'Хуудсууд', [
  heroGroup(),
  lt('factsHeading', 'Товч мэдээллийн гарчиг'),
  { name: 'facts', label: 'Товч мэдээлэл', type: 'array', fields: [lt('label', 'Нэр'), lta('value', 'Утга')] },
  prose('proseA', 'Текст хэсэг 1'),
  lt('videosHeading', 'Видеоны гарчиг'),
  lta('videosIntro', 'Видеоны тайлбар'),
  {
    name: 'videos',
    label: 'Бичлэгүүд (хоосон бол "удахгүй" гэж харагдана)',
    type: 'array',
    fields: [
      { name: 'facebookUrl', label: 'Facebook бичлэгийн хаяг', type: 'text' },
      { name: 'youtubeId', label: 'эсвэл YouTube ID', type: 'text' },
    ],
  },
  lt('comingSoon', '"Бичлэг удахгүй" бичиг'),
  prose('proseB', 'Текст хэсэг 2'),
])

export const AboutPage = common('about', 'Бидний тухай хуудас', 'Хуудсууд', [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'Танилцуулга',
        fields: [
          heroGroup(),
          lt('introHeading', 'Гарчиг'),
          { name: 'stats', label: 'Тоонууд', type: 'array', fields: [lt('value', 'Тоо'), lt('label', 'Бичиг')] },
          lta('introBody', 'Текст'),
        ],
      },
      {
        label: 'Захирлын үг',
        fields: [img('directorPhoto', 'Зураг'), paragraphs('directorMessage', 'Захирлын үг'), lt('directorName', 'Нэр'), lt('directorRole', 'Албан тушаал')],
      },
      {
        label: 'Зөвлөхүүд',
        fields: [
          lt('advisorsHeading', 'Гарчиг'),
          {
            name: 'advisors',
            label: 'Зөвлөхүүд',
            type: 'array',
            fields: [lt('name', 'Нэр'), { name: 'credentials', label: 'Мэргэжил, зэрэг', type: 'array', fields: [lt('text', 'Текст')] }],
          },
        ],
      },
      {
        label: 'Тэжээл тарьяа',
        fields: [
          lt('fodderHeading', 'Гарчиг'),
          paragraphs('fodderParagraphs', 'Текст'),
          img('fodderImage', 'Арын зураг'),
          { name: 'fodderStats', label: 'Тоонууд', type: 'array', fields: [lt('value', 'Тоо'), lt('label', 'Бичиг')] },
        ],
      },
      {
        label: 'Харилцагч, хамтын ажиллагаа',
        fields: [
          lt('clientsHeading', 'Харилцагчдын гарчиг'),
          lta('clientsIntro', 'Тайлбар'),
          {
            name: 'clientGroups',
            label: 'Харилцагчдын бүлэг',
            type: 'array',
            fields: [lt('title', 'Бүлгийн нэр'), { name: 'items', label: 'Байгууллагууд', type: 'array', fields: [lt('text', 'Нэр')] }],
          },
          lt('partnershipsHeading', 'Хамтын ажиллагааны гарчиг'),
          paragraphs('partnerships', 'Текст'),
          lt('ctaHeading', 'Доод уриалгын гарчиг'),
          lta('ctaLede', 'Доод уриалгын тайлбар'),
          lt('ctaButton', 'Товчны бичиг'),
        ],
      },
    ],
  },
])

export const ContactPage = common('contact-page', 'Холбоо барих хуудас', 'Хуудсууд', [
  heroGroup(),
  lt('infoHeading', 'Мэдээллийн гарчиг'),
  lt('formHeading', 'Маягтын гарчиг'),
  lta('formIntro', 'Маягтын тайлбар'),
  lt('labelName', 'Нэр талбар'),
  lt('labelEmail', 'И-мэйл талбар'),
  lt('labelPhone', 'Утас талбар'),
  lt('labelMessage', 'Мессеж талбар'),
  lt('submit', 'Илгээх товч'),
  lt('quotePrefill', 'Бүтээгдэхүүнээр ирэхэд бөглөгдөх текст ({product})'),
  lt('successMessage', 'Амжилттай илгээсний дараах бичиг'),
  lt('errorMessage', 'Алдааны бичиг'),
])

export const NewsPage = common('news-page', 'Мэдээ хуудас', 'Хуудсууд', [
  heroGroup(),
  lt('readMore', '"Дэлгэрэнгүй" бичиг'),
  lt('backLabel', '"Мэдээ рүү буцах" бичиг'),
  lt('emptyLabel', 'Мэдээ байхгүй үеийн бичиг'),
])

export const allGlobals = [HomePage, ProductsPage, FodderPage, Cop17Page, AboutPage, ContactPage, NewsPage, Navigation, SiteSettings]
