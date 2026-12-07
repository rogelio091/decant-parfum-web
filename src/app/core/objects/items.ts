import { Gender, Item, ItemStatus, SizeOptions } from 'app/core/models/item.type';

const image_basePath = 'images/fragances/';

export const items_catalogue_general: Item[] = [
  {
    id: 1,
    house: 'Adolfo Dominguez',
    name: 'Lima Tonka',
    description:
      'Combina notas vibrantes que evocan energía y vitalidad con una base cálida y suave, ideal para climas cálidos y uso diario. Su versatilidad la hace perfecta para hombres que buscan una esencia moderna y equilibrada.',
    image: 'Limatonka.jpg',
    notes: {
      top: 'lima, limón, acorde marino',
      middle: 'haba tonka, cedro, pachulí',
      base: 'sándalo, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 45.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 90.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine, // Add appropriate gender here
    status: undefined
  },
  {
    id: 2,
    house: 'Adyan',
    name: 'Rehla',
    description:
      'Esta composición equilibrada la hace ideal para mujeres que buscan una fragancia dulce y sofisticada, adecuada para diversas ocasiones. Su longevidad y proyección son notables, asegurando una presencia duradera a lo largo del día.',
    image: 'adyanrehla.jpg',
    notes: {
      top: 'pera, naranja tangerina, bergamota, lichi',
      middle: 'fresa, orquídea de vainilla, café',
      base: 'praliné, caramelo, vainilla, pachulí, incienso, regaliz, cumarina, papiro de Egipto'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 3,
    house: 'Afnan',
    name: '9AM Dive',
    description:
      'Es valorada por su longevidad y proyección moderada, siendo adecuada para diversas ocasiones, especialmente en climas cálidos. Algunos usuarios han notado similitudes con fragancias de alta gama, considerándola una alternativa accesible sin comprometer la calidad.',
    image: '9amdive.webp',
    notes: {
      top: 'limón, menta, grosella negra, pimienta rosa',
      middle: 'manzana, incienso, cedro',
      base: 'jengibre, sándalo, pachulí, jazmín'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    house: 'Afnan',
    name: '9AM Femme',
    description:
      'Esta composición equilibrada la hace ideal para mujeres que buscan una fragancia versátil y sofisticada, adecuada para diversas ocasiones. Su longevidad y proyección son notables, asegurando una presencia duradera a lo largo del día.',
    image: '9amfemme.webp',
    notes: {
      top: 'mandarina, bergamota, toronja (pomelo)',
      middle: 'grosella negra, frambuesa',
      base: 'almizcle, ámbar, naranja'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 4
  },
  {
    house: 'Afnan',
    name: '9PM Femme',
    description:
      'Esta composición equilibrada la hace ideal para mujeres que buscan una fragancia versátil y sofisticada, adecuada para diversas ocasiones, especialmente para uso nocturno. Su longevidad y proyección son notables, asegurando una presencia duradera a lo largo de la noche.',
    image: '9pmfemme.webp',
    notes: {
      top: 'frambuesa, manzana, violeta, naranja',
      middle: 'rosa, peonía, iris, jazmín',
      base: 'ciprés, pino, cedro, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 5
  },
  {
    house: 'Afnan',
    name: '9PM Rebel',
    description:
      'Esta composición se abre con una explosión jugosa de frutas, seguida de un corazón amaderado y un fondo dulce y cálido, ofreciendo una experiencia olfativa equilibrada y versátil.',
    image: '9pmrebel.jpg',
    notes: {
      top: 'mandarina, piña, manzana Granny Smith',
      middle: 'cedro, musgo de roble, vainilla',
      base: 'caramelo, maderas secas, ámbar gris, almizcle'
    },

    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 6
  },
  {
    house: 'Afnan',
    name: '9PM',
    description:
      'Es frecuentemente comparada con fragancias de diseñador como "Jean Paul Gaultier Ultra Male," siendo una alternativa más accesible pero igualmente sofisticada. Su proyección y longevidad son notables, lo que la convierte en una elección destacada para quienes buscan un perfume que deje huella.',
    image: '9pm.jpg',
    notes: {
      top: 'manzana, canela, lavanda silvestre, bergamota',
      middle: 'flor de azahar del naranjo, lirio de los valles (muguete)',
      base: 'vainilla, haba tonka, ámbar, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 7
  },
  {
    house: 'Al Haramain',
    name: 'Amber Oud Gold',
    description:
      'Se caracteriza por una apertura fresca con notas de bergamota y acordes verdes, que dan paso a un corazón dulce y afrutado de melón, piña y notas dulces, complementadas por ámbar. La base combina notas amaderadas, vainilla y almizcle, ofreciendo una estela cálida y envolvente.',
    image: 'alharamainoudgold.webp',
    notes: {
      top: 'bergamota, notas verdes',
      middle: 'melón, piña, notas dulces, ámbar',
      base: 'almizcle, vainilla, notas amaderadas'
    },

    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 8
  },
  {
    house: 'Arabiyat',
    name: 'Nyla',
    description:
      'Esta composición se abre con una mezcla vibrante de frutas, coco y néctar de durazno, que aportan una dulzura tropical. El corazón floral, dominado por las flores de tiaré, añade una elegancia exótica. La base de sándalo y heliotropo proporciona una calidez cremosa y un toque empolvado, respectivamente, que redondean la fragancia con suavidad y profundidad.',
    image: 'nyla.webp',
    notes: {
      top: 'acorde frutal, coco, néctar de durazno',
      middle: 'acorde floral, flores de tiaré',
      base: 'sándalo, heliotropo'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 9
  },
  {
    house: 'Armaf',
    name: 'Odyssey Mandarin Sky',
    description:
      'Esta composición equilibrada la hace ideal para hombres que buscan una fragancia versátil y sofisticada, adecuada para diversas ocasiones. Su longevidad y proyección son notables, asegurando una presencia duradera a lo largo del día.',
    image: 'mandarinsky.webp',
    notes: {
      top: 'mandarina, naranja, azafrán, salvia',
      middle: 'caramelo, haba tonka, cempasúchil (tagete, clavelón)',
      base: 'ambroxan, vetiver, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 10
  },
  {
    house: 'Armaf',
    name: 'Club de Nuit Intense EDP',
    description:
      'Esta composición se abre con una mezcla vibrante de cítricos y frutas, seguida de un corazón floral y amaderado, y culmina con una base cálida y sensual. Es ideal para hombres que buscan una fragancia versátil y duradera, adecuada para diversas ocasiones.',
    image: 'clubdenuitedp.jpg',
    notes: {
      top: 'limón, piña, grosellas negras, bergamota, manzana',
      middle: 'abedul, jazmín, rosa',
      base: 'almizcle, ámbar gris, pachulí, vainilla'
    },

    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 11
  },
  {
    house: 'Armaf',
    name: 'Club de Nuit Women EDP',
    description:
      'Esta composición se abre con notas cítricas y afrutadas, seguida de un corazón floral y exótico, y culmina con una base cálida y terrosa. Es ideal para mujeres que buscan una fragancia versátil y duradera, adecuada para diversas ocasiones.',
    image: 'clubdenuitwomen.jpg',
    notes: {
      top: 'naranja, toronja (pomelo), bergamota, durazno (melocotón)',
      middle: 'rosa, jazmín, geranio, lichi',
      base: 'pachulí, vainilla, almizcle, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 12
  },
  {
    house: 'Banderas',
    name: 'The Icon Attitude',
    description:
      'Es una fragancia masculina de la familia olfativa aromática fougère, diseñada para hombres modernos y seguros de sí mismos. Esta Eau de Parfum se caracteriza por una composición equilibrada que combina notas frescas, dulces y amaderadas.',
    image: 'banderasattitude.jpg',
    notes: {
      top: 'mandarina, néctar de pera, pimienta rosa',
      middle: 'lavanda, geranio, jazmín',
      base: 'sándalo, ámbar, caramelo, musgo'
    },
    options: [
      { name: SizeOptions.ML5, price: 45.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 90.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 13
  },
  {
    house: 'Bharara',
    name: 'King EDP',
    description:
      'Esta composición equilibrada la hace ideal para hombres que buscan una fragancia versátil y sofisticada, adecuada para diversas ocasiones. Su longevidad y proyección son notables, asegurando una presencia duradera a lo largo del día.',
    image: 'bhararaking.webp',
    notes: {
      top: 'naranja, limón, bergamota',
      middle: 'notas afrutadas',
      base: 'vainilla, almizcle blanco, ámbar'
    },

    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 14
  },
  {
    house: 'Bharara',
    name: 'King Gold Edition EDP',
    description:
      'Esta composición se abre con una explosión cítrica de naranja dulce, bergamota y limón, proporcionando una entrada fresca y energizante. El corazón introduce una mezcla dulce y exótica de frutos rojos y coco, aportando profundidad y carácter a la fragancia. Finalmente, la base combina almizcle blanco, vainilla y ámbar, ofreciendo una estela cálida y envolvente que perdura en la piel.',
    image: 'bhararakinggold.webp',
    notes: {
      top: 'naranja dulce, bergamota, limón',
      middle: 'frutas rojas, coco',
      base: 'almizcle blanco, vainilla, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 15
  },
  {
    house: 'Bharara',
    name: 'Rohit Azure',
    description:
      'Esta fragancia es ideal para el uso diario y ocasiones especiales, ofreciendo una experiencia olfativa que evoluciona a lo largo del día, desde una apertura vibrante hasta una base reconfortante.',
    image: 'bharararohit.jpg',
    notes: {
      top: 'bergamota, mandarina, naranja dulce, limón, jengibre',
      middle: 'cognac, mimosa francesa, neroli, osmanto, jazmín blanco',
      base: 'vainilla cremosa, ámbar, sándalo, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 16
  },
  {
    house: 'Bharara',
    name: 'Rome Pour Femme',
    description:
      'Esta armoniosa fusión de notas la hace una fragancia cautivadora para la mujer moderna y segura de sí misma. Es ideal para diversas ocasiones, desde salidas casuales hasta eventos formales, y se adapta especialmente bien a las estaciones de primavera, otoño e invierno. Su duración es notable, permaneciendo en la piel entre 6 y 8 horas.',
    image: 'bharararomefemme.webp',
    notes: {
      top: 'grosella negra, pimienta rosa, bergamota',
      middle: 'jazmín',
      base: 'vainilla, cachemira, madera de guayaco'
    },

    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 17
  },
  {
    house: 'Bharara',
    name: 'Rome Pour Homme',
    description:
      'Esta composición se abre con la frescura de la lavanda, aportando un toque floral y calmante. En el corazón, la cálida vainilla añade una suavidad cremosa y dulce. La base está anclada por el carácter verde y amaderado del vetiver, proporcionando un acabado refinado y masculino.',
    image: 'bharararomehomme.webp',
    notes: {
      top: 'lavanda',
      middle: 'vainilla',
      base: 'vetiver'
    },

    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 18
  },
  {
    house: 'Bharara',
    name: 'Velvet Rose',
    description:
      'Ha sido comparada con el perfume "Yara" de Lattafa, destacando por su desempeño superior en términos de duración y proyección. Es ideal para quienes buscan una fragancia dulce y floral con un toque oriental, adecuada para diversas ocasiones y estaciones del año.',
    image: 'bhararavelvetrose.png',
    notes: {
      top: 'orquídea, heliotropo, naranja tangerina',
      middle: 'acuerdo goloso, frutas tropicales',
      base: 'vainilla, almizcle, sándalo'
    },

    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 19
  },
  {
    house: 'Burberry',
    name: 'Women',
    description:
      'Apertura fresca y aromática, seguida de un corazón floral y amaderado, y culmina con una base cálida y reconfortante.',
    image: 'burberrywomen.jpg',
    notes: {
      top: 'lavanda, bergamota, tomillo, menta',
      middle: 'geranio, sándalo, musgo, cedro',
      base: 'ámbar, haba tonka'
    },

    options: [
      { name: SizeOptions.ML5, price: 45.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 90.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 20
  },
  {
    house: 'Burberry',
    name: 'Hero EDP',
    description:
      'Apertura fresca y resinosa, seguida de un corazón cálido y especiado, y culmina con una base robusta y amaderada.',
    image: 'burberryheroedp.jpg',
    notes: {
      top: 'agujas de pino, incienso de olíbano (franquincienso)',
      middle: 'benjuí, incienso',
      base: 'cedro del Atlas, cedro del Himalaya, cedro de Virginia'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 21
  },
  {
    house: 'Carolina Herrera',
    name: '212 Men',
    description:
      'Apertura fresca y especiada, seguida de un corazón floral y aromático, y culmina con una base amaderada y almizclada que aporta profundidad y calidez a la fragancia.',
    image: '212men.png',
    notes: {
      top: 'notas verdes, toronja (pomelo), especias, bergamota, lavanda, petit grain',
      middle: 'jengibre, violeta, gardenia, salvia',
      base: 'almizcle, sándalo, incienso, vetiver, madera de gaiac, ládano'
    },

    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 22
  },
  {
    house: 'Carolina Herrera',
    name: '212 VIP Black',
    description:
      'Apertura especiada y ligeramente amarga, seguida de un corazón aromático de lavanda, y culmina con una base dulce y almizclada que aporta profundidad y sensualidad a la fragancia.',
    image: '212vipblack.jpg',
    notes: {
      top: 'absenta, anís, hinojo',
      middle: 'lavanda',
      base: 'vaina de vainilla negra, almizcle'
    },

    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 23
  },
  {
    house: 'Carolina Herrera',
    name: 'CH Men Pasión',
    description:
      'Apertura especiada y aromática, seguida de un corazón floral y amaderado, y culmina con una base cálida y profunda que aporta sofisticación y elegancia a la fragancia.',
    image: 'chmenpasion.jpg',
    notes: {
      top: 'incienso de olíbano (franquincienso), neroli de Túnez, pimienta rosa',
      middle: 'iris, mirra, cedro de Texas',
      base: 'sándalo australiano, vainilla Bourbon, haba tonka, notas amaderadas oscuras, Amberwood'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 24
  },
  {
    house: 'Clinique',
    name: 'Happy For Men',
    description:
      'Apertura fresca y cítrica, seguida de un corazón floral suave, y culmina con una base amaderada y almizclada que aporta profundidad y calidez a la fragancia.',
    image: 'cliniqueformen.webp',
    notes: {
      top: 'mandarina, lima, notas marinas, limón, notas verdes',
      middle: 'fresia, jazmín, lirio de los valles, rosa',
      base: 'ciprés, cedro, almizcle, madera de gaiac'
    },

    options: [
      { name: SizeOptions.ML5, price: 40.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 80.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 25
  },
  {
    house: 'Dolce & Gabbana',
    name: 'Light Blue',
    description:
      'Apertura fresca y afrutada, seguida de un corazón floral delicado, y culmina con una base amaderada y almizclada que aporta profundidad y calidez a la fragancia.',
    image: 'lightbluewomen.jpg',
    notes: {
      top: 'limón siciliano, manzana, cedro, campanilla',
      middle: 'bambú, jazmín, rosa blanca',
      base: 'cedro, almizcle, ámbar'
    },

    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 26
  },
  {
    house: 'Dolce & Gabbana',
    name: 'The One Men EDP',
    description:
      'Una fragancia cálida y elegante que combina frescura y especias con un fondo amaderado profundo, ideal para el hombre carismático y seguro de sí mismo.',
    image: 'theonemendp.jpg',
    notes: {
      top: 'toronja (pomelo), cilantro, albahaca',
      middle: 'jengibre, cardamomo, flor de azahar del naranjo',
      base: 'ámbar, tabaco, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 27
  },
  {
    house: 'Dolce & Gabbana',
    name: 'The One Women EDP',
    description:
      'Una fragancia floral oriental que combina notas frutales contemporáneas con flores blancas clásicas, reflejando la feminidad y elegancia de la mujer moderna.',
    image: 'theonewomenedp.webp',
    notes: {
      top: 'lichi, mandarina, durazno (melocotón), bergamota',
      middle: 'azucena, ciruela, jazmín, lirio de los valles (muguete)',
      base: 'ámbar, almizcle, vainilla, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 28
  },
  {
    house: 'Elizabeth Arden',
    name: 'My Fifth Avenue',
    description:
      'Una fragancia floral vigorizante que combina notas cítricas, almizcles y maderas, capturando la energía y las posibilidades ilimitadas de la emblemática Quinta Avenida de Nueva York.',
    image: 'Myfifthavenu.jpg',
    notes: {
      top: 'limón, mandarina, notas ozónicas, hojas de violeta',
      middle: 'flor de loto, jazmín',
      base: 'almizcles, maderas de ámbar, raíz de lirio, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 29
  },
  {
    house: 'Giorgio Armani',
    name: 'Acqua di Gio Parfum',
    description:
      'Una fragancia masculina que combina la frescura del mar con notas amaderadas y aromáticas, capturando la esencia de la naturaleza y la elegancia contemporánea.',
    image: 'giorgioarmaniacquadigioparfum.webp',
    notes: {
      top: 'notas marinas, bergamota',
      middle: 'romero, esclarea, geranio',
      base: 'incienso de olíbano, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 30
  },
  {
    house: 'Giorgio Armani',
    name: 'Acqua di Gio Profondo EDP',
    description:
      'Una fragancia masculina de la familia olfativa Aromática Acuática, lanzada en 2020. Combina notas marinas frescas en la salida, seguidas por un corazón de esencias aromáticas, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma profundo y sofisticado.',
    image: 'giorgioarmaniacquadigioprofondoedp.jpg',
    notes: {
      top: 'notas marinas, aquozone, bergamota, mandarina verde',
      middle: 'romero, lavanda, ciprés, lentisco',
      base: 'almizcle, pachulí, ámbar mineral'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 31
  },
  {
    house: 'Giorgio Armani',
    name: 'Stronger With You Intensely',
    description:
      'Una fragancia masculina intensa y envolvente que combina notas especiadas, dulces y amaderadas, reflejando una pasión profunda y una conexión inquebrantable.',
    image: 'giorgioarmanistrongerwithyouintensely.webp',
    notes: {
      top: 'pimienta rosa, enebro de Virginia, violeta',
      middle: 'tófe, canela, lavanda, salvia',
      base: 'vainilla, ámbar, haba tonka, gamuza'
    },
    options: [
      { name: SizeOptions.ML5, price: 100.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 200.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 32
  },
  {
    house: 'Givenchy',
    name: 'Gentleman Society Extrême',
    description:
      'Una fragancia masculina audaz que combina notas especiadas, florales y amaderadas, diseñada para el caballero moderno que desafía los límites en busca de la excelencia.',
    image: 'givenchygentlemansocietyextreme.jpg',
    notes: {
      top: 'nuez moscada, menta picante, esclarea',
      middle: 'café, raíz de lirio, narciso francés, vetiver de Madagascar, vetiver de Haití',
      base: 'vainilla de Madagascar, sándalo australiano, cedro del Himalaya'
    },
    options: [
      { name: SizeOptions.ML5, price: 85.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 170.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 33
  },
  {
    house: 'Givenchy',
    name: 'Irresistible Eau de Parfum',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal, lanzada en 2020 y creada por los perfumistas Fanny Bal, Dominique Ropion y Anne Flipo. Combina notas frescas y afrutadas en la salida, seguidas por un corazón floral, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma encantador y sofisticado.',
    image: 'givenchyirresistible.jpg',
    notes: {
      top: 'pera, almizcle ambreta',
      middle: 'rosa, iris',
      base: 'cedro de Virginia, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 34
  },
  {
    house: 'Gisada',
    name: 'Ambassador Men Eau de Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Amaderada Aromática, lanzada en 2019 y creada por el perfumista Andreas Wilhelm. Combina notas frescas y afrutadas en la salida, seguidas por un corazón especiado y floral, y culmina con un fondo amaderado y cálido, ofreciendo un aroma sofisticado y versátil.',
    image: 'gisadaambassadormen.webp',
    notes: {
      top: 'mandarina verde, manzana, cardamomo, violeta',
      middle: 'lavanda, pimienta negra, peonía, pachulí, mango',
      base: 'vetiver, ámbar, vainilla, musgo, madera de teca'
    },
    options: [
      { name: SizeOptions.ML5, price: 110.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 220.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 35
  },
  {
    house: 'Halloween',
    name: 'Man X',
    description:
      'Una fragancia masculina intrigante que fusiona notas especiadas y dulces, evocando la energía y el misterio de la noche urbana.',
    image: 'halloweenmanx.jpg',
    notes: {
      top: 'cardamomo, lavanda, limón (lima ácida)',
      middle: 'café, whisky, canela, cuero, notas minerales',
      base: 'haba tonka, ámbar, incienso'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 36
  },
  {
    house: 'Hermès',
    name: 'H24 Herbes Vives',
    description:
      'Una fragancia masculina fresca que combina la potencia de un ramo de hierbas frescas, la textura de una granita de pera y la vivacidad de una molécula de alta tecnología, Physcool®, evocando la sensación de redescubrir la naturaleza urbana después de la lluvia.',
    image: 'hermesh24herbesvives.jpg',
    notes: {
      top: 'hierbas frescas',
      middle: 'granita de pera',
      base: 'Physcool®'
    },
    options: [
      { name: SizeOptions.ML5, price: 100.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 200.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 37
  },
  {
    house: 'Hugo Boss',
    name: 'Bottled Elixir',
    description:
      'Una fragancia amaderada y ambarina altamente concentrada que irradia confianza, diseñada para el hombre moderno que busca sofisticación y profundidad en su aroma.',
    image: 'hugobossbottledelixir.webp',
    notes: {
      top: 'incienso, cardamomo',
      middle: 'pachulí, vetiver',
      base: 'ládano, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 38
  },
  {
    house: 'Jean Paul Gaultier',
    name: 'Le Beau Le Parfum',
    description:
      'Una fragancia masculina que combina notas frescas y exóticas, creando un aroma seductor y sofisticado, ideal para el hombre moderno.',
    image: 'jeanpaulgaultierlebeauleparfum.jpg',
    notes: {
      top: 'piña, iris, ciprés, jengibre',
      middle: 'coco, notas amaderadas',
      base: 'haba tonka, sándalo, ámbar, ámbar gris'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 39
  },
  {
    house: 'Jean Paul Gaultier',
    name: 'Le Beau Paradise Garden',
    description:
      'Una fragancia masculina que fusiona notas verdes, acuáticas y amaderadas, evocando un paraíso tropical donde la frescura del coco y el higo verde se entrelazan con la calidez del sándalo.',
    image: 'jeanpaulgaultierlebeauparadisegarden.jpg',
    notes: {
      top: 'notas acuáticas, notas verdes, menta, jengibre',
      middle: 'coco, higo, sal',
      base: 'sándalo, haba tonka'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 40
  },
  {
    house: 'Jean Paul Gaultier',
    name: 'Le Male Elixir',
    description:
      "Una fragancia masculina intensa que reinterpreta el clásico 'Le Male' con una composición más rica y compleja, incorporando notas profundas y cálidas como miel y tabaco, creando una experiencia olfativa seductora y audaz.",
    image: 'jeanpaulgaultierlemaleelixir.webp',
    notes: {
      top: 'lavanda, menta',
      middle: 'vainilla, benjuí',
      base: 'miel, haba tonka, tabaco'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 41
  },
  {
    house: 'Jean Paul Gaultier',
    name: 'Le Male Le Parfum',
    description:
      "Una reinterpretación intensa y sofisticada del clásico 'Le Male', que combina notas orientales y amaderadas para ofrecer una fragancia masculina profunda y seductora.",
    image: 'jeanpaulgaultierlemaleleparfum.png',
    notes: {
      top: 'cardamomo',
      middle: 'lavanda, iris',
      base: 'vainilla, notas orientales, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 42
  },
  {
    house: 'Jean Paul Gaultier',
    name: 'Le Male Lover',
    description:
      'Una fragancia sensual y carnal que captura la esencia del sol y el mar, evocando la piel cálida sobre arena húmeda, refrescada por la brisa marina.',
    image: 'jeanpaulgaultierlemalelover.webp',
    notes: {
      top: 'pimienta blanca, lima dedo',
      middle: 'ámbar gris, notas marinas, almizcle',
      base: 'vainilla, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 43
  },
  {
    house: 'Jean Paul Gaultier',
    name: 'Ultra Male',
    description:
      "Una reinterpretación intensa y moderna del clásico 'Le Male', que combina notas dulces y especiadas para ofrecer una fragancia masculina seductora y poderosa.",
    image: 'jeanpaulgaultierultramale.jpg',
    notes: {
      top: 'bergamota, pera, lavanda negra, menta',
      middle: 'comino, canela, salvia esclarea, flor azteca negra',
      base: 'vainilla negra, ámbar, cedro, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 44
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Ace',
    description:
      'Una fragancia unisex que abre con un vibrante zest de limón y flor de azahar, pasa a un corazón especiado, y se asienta en una cálida base de sándalo, almizcle y ámbar, ofreciendo un aroma versátil para cualquier ocasión.',
    image: 'jomilanogosace.webp',
    notes: {
      top: 'zest de limón, flor de azahar',
      middle: 'especias',
      base: 'sándalo, almizcle, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 45
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Bid',
    description:
      'Una fragancia unisex que combina notas especiadas y florales, ofreciendo una experiencia olfativa sofisticada y envolvente, ideal para quienes buscan un aroma distintivo y elegante.',
    image: 'jomilanogosbid.png',
    notes: {
      top: 'cardamomo, iris, violeta, ambroxan',
      middle: 'almizcle',
      base: 'madera de sándalo, madera de cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 46
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Diamond',
    description:
      'Una fragancia unisex que combina notas especiadas, cítricas y amaderadas, creando un aroma equilibrado y seductor, ideal para quienes buscan distinción y refinamiento.',
    image: 'jomilanogosdiamond.webp',
    notes: {
      top: 'especias, naranja sanguina, pimienta negra',
      middle: 'lavanda, flor de azahar',
      base: 'notas amaderadas, musgo, sándalo blanco, haba tonka, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 47
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Full House',
    description:
      'Una fragancia unisex de la familia olfativa Ámbar Especiada, combina notas cítricas frescas, un corazón especiado y floral, y un fondo amaderado y cálido, ideal para ocasiones versátiles.',
    image: 'jomilanofullhouse.webp',
    notes: {
      top: 'bergamota de Calabria, naranja de Sicilia, cidra de Sicilia',
      middle: 'neroli tunecino, jengibre nigeriano, canela de Ceilán',
      base: 'té negro chino, madera de guayaco, olíbano, ambroxan'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 48
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades High Roller',
    description:
      'Una fragancia unisex que se abre con una mezcla refrescante de pomelo, bergamota y grosella negra, seguida de un corazón cálido de jengibre, canela, cidra y cardamomo, y culmina con notas de fondo de pimienta rosa y pachulí, aportando profundidad y riqueza al aroma.',
    image: 'jomilanogoshigherroller.jpg',
    notes: {
      top: 'pomelo, bergamota, grosella negra',
      middle: 'jengibre, canela, cidra, cardamomo',
      base: 'pimienta rosa, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 49
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Jackpot',
    description:
      'Una fragancia unisex que se abre con notas cítricas y de bergamota, evoluciona hacia un corazón afrutado y dulce, y culmina en una base cálida de ámbar, almizcle y vainilla, ofreciendo un aroma equilibrado y sofisticado.',
    image: 'jomilanogosjackpot.png',
    notes: {
      top: 'cítricos, bergamota',
      middle: 'notas frutales dulces',
      base: 'ámbar, almizcle, vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 50
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades King',
    description:
      'Una fragancia unisex que se abre con una explosión cítrica de naranja, limón y bergamota, seguida de un corazón afrutado, y culmina en una base cálida y suave de ámbar, vainilla de Madagascar y almizcle blanco, ofreciendo un aroma equilibrado y sofisticado.',
    image: 'jomilanogosking.jpg',
    notes: {
      top: 'naranja, limón, bergamota',
      middle: 'frutas',
      base: 'ámbar, vainilla de Madagascar, almizcle blanco'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 51
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Moon',
    description:
      'Una fragancia unisex que combina notas florales de gardenia, clavel y jazmín, enriquecidas con un corazón de pachulí, flores, notas marinas y sándalo, y una base dulce de caramelo y café, creando un aroma hipnótico y seductor inspirado en las noches mágicas de Nueva York.',
    image: 'jomilanogosmoon.webp',
    notes: {
      top: 'gardenia, clavel, jazmín',
      middle: 'pachulí, flores, notas marinas, sándalo',
      base: 'caramelo, café'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 52
  },
  {
    house: 'Jo Milano',
    name: 'Game of Spades Rouge Extrait',
    description:
      'Una fragancia unisex que combina notas florales y amaderadas, ofreciendo un aroma sofisticado y envolvente, ideal para quienes buscan distinción y elegancia.',
    image: 'jomilanogosrougeextrait.jpg',
    notes: {
      top: 'jazmín, lavanda, bergamota',
      middle: 'amberwood, ámbar gris',
      base: 'notas amaderadas, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 53
  },
  {
    house: 'Lancôme',
    name: 'La Vie Est Belle Rose Extraordinaire',
    description:
      'Una reinterpretación moderna de la flor icónica de Lancôme, que combina el Concreto de Iris con tres extractos preciosos de rosa: agua fresca de rosa, absoluto de rosa damascena y un acorde de rosa espacial. Su corazón floral se realza con matices de almizcle amaderado, aportando profundidad y modernidad a la fragancia.',
    image: 'lancomelavieestbelleroseextraordinaire.jpg',
    notes: {
      top: 'bergamota, naranja, acorde de tallo verde',
      middle: 'concreto de iris, agua de rosa, absoluto de rosa damascena, acorde de rosa espacial',
      base: 'almizcle, ambroxan, sándalo, musgo, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 100.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 200.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 54
  },
  {
    house: 'Lattafa',
    name: 'Asad',
    description:
      'Una fragancia masculina de la familia olfativa Ámbar, lanzada en 2021. Combina notas especiadas y dulces, ofreciendo un aroma sofisticado y duradero que refleja poder y elegancia.',
    image: 'lattafaasad.webp',
    notes: {
      top: 'pimienta negra, tabaco, piña',
      middle: 'pachulí, café, iris',
      base: 'vainilla, ámbar, madera seca, benjuí, ládano'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 55
  },
  {
    house: 'Lattafa',
    name: 'Asad Zanzibar',
    description:
      'Una fragancia masculina que combina notas especiadas y frescas, evocando la esencia exótica de Zanzíbar. Lanzada en 2024, esta Eau de Parfum ofrece una experiencia olfativa única y duradera.',
    image: 'lattafaasadzanzibar.webp',
    notes: {
      top: 'pimienta negra, lavanda marina',
      middle: 'agua de coco salada, iris',
      base: 'vainilla, incienso'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 56
  },
  {
    house: 'Lattafa',
    name: 'Eclaire',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal Gourmand, lanzada en 2024. Combina notas dulces y cremosas que evocan la indulgencia de un postre gourmet, ofreciendo un aroma delicioso y envolvente.',
    image: 'lattafaeclaireedp.jpg',
    notes: {
      top: 'caramelo, leche, azúcar',
      middle: 'miel, flores blancas',
      base: 'vainilla, praliné, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 57
  },
  {
    house: 'Lattafa',
    name: 'Haya',
    description:
      'Una fragancia femenina que combina notas frutales y florales, ofreciendo un aroma dulce y sofisticado, ideal para mujeres que buscan destacar con elegancia.',
    image: 'lattafahayaedp.webp',
    notes: {
      top: 'champaña, fresa, naranja tangerina, naranja sanguina, rosa',
      middle: 'gardenia, jazmín, orquídea de vainilla',
      base: 'ámbar, sándalo, castaña'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 58
  },
  {
    house: 'Lattafa',
    name: 'Her Confession',
    description:
      'Una fragancia femenina que equilibra calidez, misterio y elegancia. Se abre con una cautivadora mezcla de canela y acordes místicos, evolucionando hacia un corazón floral de jazmín, nardo e incienso, y culmina con una base sensual de vainilla, haba tonka y almizcle. Ideal para la mujer moderna que irradia confianza y encanto.',
    image: 'lattafaherconfession.webp',
    notes: {
      top: 'acorde místico, canela',
      middle: 'jazmín, nardo, incienso, mahonial',
      base: 'vainilla, haba tonka, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 59
  },
  {
    house: 'Lattafa',
    name: 'His Confession',
    description:
      'Una fragancia masculina de la familia olfativa Oriental Amaderada, lanzada en 2024. Combina notas especiadas y amaderadas, ofreciendo un aroma sofisticado y duradero que refleja confianza y elegancia.',
    image: 'lattafahisconfession.jpg',
    notes: {
      top: 'canela, lavanda, mandarina',
      middle: 'iris, benjuí, ciprés, mahonial',
      base: 'vainilla, haba tonka, ámbar, cedro, incienso, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 60
  },
  {
    house: 'Lattafa',
    name: 'Badee Al Oud Honor & Glory',
    description:
      'Una fragancia unisex de la familia olfativa Ámbar Afrutada, lanzada en 2023. Combina notas dulces y especiadas, ofreciendo un aroma sofisticado y duradero que refleja lujo y elegancia.',
    image: 'lattafahonoryglory.jpeg',
    notes: {
      top: 'piña, créme brûlée',
      middle: 'canela, benjuí, cúrcuma (azafrán de la India), pimienta negra',
      base: 'vainilla, cachemira, sándalo, musgo'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 61
  },
  {
    house: 'Lattafa',
    name: 'Khamrah',
    description:
      'Una fragancia unisex de la familia olfativa Aromática Especiada, lanzada en 2022. Combina notas cálidas y dulces, ofreciendo un aroma sofisticado y envolvente que refleja lujo y elegancia.',
    image: 'lattafakhamrah.jpg',
    notes: {
      top: 'canela, nuez moscada, bergamota',
      middle: 'dátiles, praliné, nardos, mahonial',
      base: 'vainilla, haba tonka, benjuí, mirra, amberwood, akigalawood'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 62
  },
  {
    house: 'Lattafa',
    name: 'Khamrah Qahwa',
    description:
      'Una fragancia unisex de la familia olfativa Ámbar Vainilla, lanzada en 2023. Combina notas especiadas y dulces, ofreciendo un aroma cálido y envolvente que evoca la esencia del café árabe.',
    image: 'lattafakhamrahqahwa.jpg',
    notes: {
      top: 'canela, cardamomo, jengibre',
      middle: 'praliné, frutas confitadas, flores blancas',
      base: 'café, vainilla, haba tonka, benjuí, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 63
  },
  {
    house: 'Lattafa',
    name: 'Mayar for Women',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal, lanzada en 2022. Combina notas dulces y florales, ofreciendo un aroma elegante y sofisticado, ideal para mujeres que buscan destacar con sutileza y encanto.',
    image: 'lattafamayarforwomen.jpg',
    notes: {
      top: 'frambuesa, lichi, hoja de violeta',
      middle: 'peonía, rosa blanca, jazmín',
      base: 'vainilla, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 64
  },
  {
    house: 'Lattafa',
    name: 'Yara',
    description:
      'Una fragancia femenina de la familia olfativa Ámbar Vainilla, lanzada en 2020. Combina notas florales y frutales con un fondo dulce y amaderado, ofreciendo un aroma sofisticado y envolvente, ideal para mujeres que buscan destacar con elegancia.',
    image: 'lattafayara.webp',
    notes: {
      top: 'orquídea, heliotropo, naranja tangerina',
      middle: 'acuerdo goloso, frutas tropicales',
      base: 'vainilla, almizcle, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 65
  },
  {
    house: 'Lattafa',
    name: 'Yara Candy',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal Gourmand, lanzada en 2024. Combina notas dulces y afrutadas, ofreciendo un aroma juvenil y encantador, ideal para mujeres que buscan una esencia alegre y deliciosa.',
    image: 'lattafayaracandy.jpg',
    notes: {
      top: 'grosellas negras, mandarina verde',
      middle: 'caramelo efervescente de fresa, gardenia',
      base: 'vainilla, ámbar, sándalo, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 66
  },
  {
    house: 'Lattafa',
    name: 'Yara Moi',
    description:
      'Una fragancia femenina de la familia olfativa Floral Dulce, lanzada en 2022. Combina notas de durazno y jazmín en la salida, seguidas por un corazón de caramelo y ámbar, y culmina con un fondo de pachulí y sándalo, ofreciendo un aroma elegante y sofisticado.',
    image: 'lattafayaramoi.webp',
    notes: {
      top: 'durazno (melocotón), jazmín',
      middle: 'caramelo, ámbar',
      base: 'pachulí, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 67
  },
  {
    house: 'Lattafa',
    name: 'Yara Tous',
    description:
      'Una fragancia femenina de la familia olfativa Frutal Dulce, lanzada en 2023. Combina notas exóticas y cremosas, ofreciendo un aroma tropical y envolvente, ideal para mujeres que buscan una esencia fresca y encantadora.',
    image: 'lattafayaratous.jpg',
    notes: {
      top: 'mango, coco, maracuyá (fruta de la pasión)',
      middle: 'jazmín, heliotropo, flor de azahar del naranjo',
      base: 'vainilla, almizcle, cachemira'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 68
  },
  {
    house: 'Maison Alhambra',
    name: 'Jean Lowe Immortel',
    description:
      'Una fragancia masculina de la familia olfativa Ámbar, lanzada en 2023. Combina notas cítricas y especiadas en la salida, seguidas por un corazón aromático y acuático, y culmina con un fondo ambarado y resinoso, ofreciendo un aroma sofisticado y duradero.',
    image: 'maisonalhambrajeanloweimmortel.webp',
    notes: {
      top: 'toronja (pomelo), jengibre, bergamota',
      middle: 'romero, notas acuáticas, salvia, geranio',
      base: 'ambroxan, ámbar, ládano'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 69
  },
  {
    house: 'Maison Alhambra',
    name: "L'Intrude",
    description:
      'Una fragancia femenina de la familia olfativa Floral, lanzada en 2022. Combina notas frutales y florales, ofreciendo un aroma sofisticado y envolvente, ideal para mujeres que buscan destacar con elegancia.',
    image: 'maisonalhambralIntrude.webp',
    notes: {
      top: 'pera, bergamota',
      middle: 'nardos, flor de azahar del naranjo, jazmín sambac',
      base: 'ambroxan, pachulí, vainilla, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 70
  },
  {
    house: 'Montblanc',
    name: 'Explorer',
    description:
      'Una fragancia masculina de la familia olfativa Amaderada Aromática, lanzada en 2019. Combina notas frescas y especiadas en la salida, seguidas por un corazón de vetiver y cuero, y culmina con un fondo de pachulí, cacao y ambroxan, ofreciendo un aroma sofisticado y aventurero.',
    image: 'montblancexplorer.jpg',
    notes: {
      top: 'bergamota, pimienta rosa, esclarea',
      middle: 'vetiver de Haití, cuero',
      base: 'ambroxan, Akigalawood, hojas de pachulí de Indonesia, vaina de cacao'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 71
  },
  {
    house: 'Montblanc',
    name: 'Explorer Platinum',
    description:
      'Una fragancia masculina de la familia olfativa Amaderada Ambarada, lanzada en 2023. Combina notas frescas y verdes en la salida, seguidas por un corazón aromático, y culmina con un fondo amaderado, ofreciendo un aroma sofisticado y aventurero.',
    image: 'montblancexplorerplatinum.webp',
    notes: {
      top: 'hojas de violeta, pomelo',
      middle: 'salvia esclarea, lavanda',
      base: 'madera de cedro, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 72
  },
  {
    house: 'Narciso Rodriguez',
    name: 'Bleu Noir Eau de Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Amaderada, lanzada en 2018. Combina notas frescas y especiadas en la salida, seguidas por un corazón de almizcle, y culmina con un fondo de cedro azul, ébano negro y vetiver, ofreciendo un aroma sofisticado y seductor.',
    image: 'narcisorodriguezbleunoiredp.jpg',
    notes: {
      top: 'bergamota, cardamomo',
      middle: 'almizcle',
      base: 'cedro azul, ébano negro, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 73
  },
  {
    house: 'Paco Rabanne',
    name: 'Invictus Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Aromática Acuática, lanzada en 2024. Combina notas frescas y acuáticas en la salida, seguidas por un corazón de jabón negro y hojas de violeta, y culmina con un fondo de sándalo, cachemira y almizcle, ofreciendo un aroma poderoso y sofisticado.',
    image: 'pacorabanneinvictusparfum.webp',
    notes: {
      top: 'notas marinas, lavanda, pimienta rosa',
      middle: 'jabón negro, hojas de violeta, mirto',
      base: 'sándalo, cachemira, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 74
  },
  {
    house: 'Paco Rabanne',
    name: 'Phantom Intense Eau de Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Ámbar Aromática, lanzada en 2024. Combina notas frescas y especiadas en la salida, seguidas por un corazón de lavanda y ron, y culmina con un fondo de vainilla, cedro y musgo, ofreciendo un aroma intenso y seductor.',
    image: 'pacorabannephantomedpintense.webp',
    notes: {
      top: 'flor de azahar del naranjo escarchada, limón, cardamomo',
      middle: 'lavanda, salvia esclarea, ron',
      base: 'vainilla, cedro, musgo'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 75
  },
  {
    house: 'Ralph Lauren',
    name: 'Ralph',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal, lanzada en el año 2000. Combina notas frescas y afrutadas en la salida, seguidas por un corazón floral, y culmina con un fondo almizclado, ofreciendo un aroma juvenil y vibrante.',
    image: 'ralphlaurenralph.jpg',
    notes: {
      top: 'hojas de manzano, mandarina italiana, fresia amarilla',
      middle: 'osmanthus japonés, magnolia, flor de tilo, boronia',
      base: 'almizcle, iris blanco'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 76
  },
  {
    house: 'Rasasi',
    name: 'Hawas Black',
    description:
      'Una fragancia masculina de la familia olfativa Aromática, lanzada en 2024. Combina notas frescas y afrutadas en la salida, seguidas por un corazón amaderado y floral, y culmina con un fondo de musgo de roble, ámbar y notas amaderadas, ofreciendo un aroma sofisticado y enérgico.',
    image: 'rasasihawasblack.webp',
    notes: {
      top: 'piña, toronja (pomelo), bergamota',
      middle: 'cedro, jazmín, pachulí',
      base: 'musgo de roble, ámbar, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 77
  },
  {
    house: 'Rasasi',
    name: 'Hawas For Him',
    description:
      'Una fragancia masculina de la familia olfativa Aromática Acuática, lanzada en 2015. Combina notas frescas y afrutadas en la salida, seguidas por un corazón acuático y especiado, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma versátil y vibrante.',
    image: 'rasasihawasforhim.webp',
    notes: {
      top: 'manzana, bergamota, limón (lima ácida), canela',
      middle: 'notas acuosas, ciruela, flor de azahar del naranjo, cardamomo',
      base: 'ámbar gris, almizcle, trozos de madera a la deriva, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 78
  },
  {
    house: 'Rasasi',
    name: 'Hawas Ice',
    description:
      'Una fragancia masculina de la familia olfativa Aromática, lanzada en 2023. Combina notas cítricas y afrutadas en la salida, seguidas por un corazón especiado y floral, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma fresco y vibrante.',
    image: 'rasasihawasice.webp',
    notes: {
      top: 'manzana, bergamota italiana, limón siciliano, anís estrellado',
      middle: 'flor de azahar del naranjo, ciruela, cardamomo',
      base: 'musgo, madera flotante, ámbar, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 79
  },
  {
    house: 'Rasasi',
    name: 'Hawas Pour Femme',
    description:
      'Una fragancia femenina de la familia olfativa Floral, lanzada en 2015. Combina notas afrutadas en la salida, seguidas por un corazón floral y cítrico, y culmina con un fondo dulce y terroso, ofreciendo un aroma sofisticado y encantador.',
    image: 'rasasihawaspourfemme.jpg',
    notes: {
      top: 'manzana, granada, toronja (pomelo)',
      middle: 'iris, jazmín sambac (sampaguita), cítricos',
      base: 'praliné, pachulí, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 80
  },
  {
    house: 'Tommy Hilfiger',
    name: 'Tommy Girl Eau de Toilette',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal, lanzada en 1996 y creada por la perfumista Calice Becker. Combina notas frescas y afrutadas en la salida, seguidas por un corazón floral y cítrico, y culmina con un fondo amaderado y ligeramente especiado, ofreciendo un aroma juvenil y vibrante.',
    image: 'tommyhilfigertommygirledt.webp',
    notes: {
      top: 'flor de manzano, camelia, mandarina, grosellas negras',
      middle: 'limón (lima ácida), madreselva, rosa, toronja (pomelo), azucena, menta, violeta',
      base: 'magnolia, jazmín, cedro, sándalo, cuero'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 81
  },
  {
    house: 'Versace',
    name: 'Crystal Noir Eau de Toilette',
    description:
      'Una fragancia femenina de la familia olfativa Oriental Floral, lanzada en 2004 y creada por el perfumista Antoine Lie. Combina notas especiadas en la salida, seguidas por un corazón floral y exótico, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma seductor y elegante.',
    image: 'versacecrystalnoiredt.jpg',
    notes: {
      top: 'jengibre, cardamomo, pimienta',
      middle: 'flor de azahar del naranjo, peonía, gardenia, coco',
      base: 'sándalo, almizcle, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 82
  },
  {
    house: 'Versace',
    name: 'Eros Eau de Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Ámbar Amaderada, lanzada en 2020. Combina notas frescas y cítricas en la salida, seguidas por un corazón aromático y especiado, y culmina con un fondo amaderado y dulce, ofreciendo un aroma intenso y seductor.',
    image: 'Versaceerosedp.webp',
    notes: {
      top: 'menta, manzana acaramelada, limón (lima ácida), mandarina',
      middle: 'ambroxan, geranio, salvia esclarea',
      base: 'vainilla, cedro, sándalo, pachulí, naranja amarga, cuero'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 83
  },
  {
    house: 'Versace',
    name: 'Eros Energy',
    description:
      'Una fragancia masculina de la familia olfativa Cítrica Aromática, lanzada en 2024. Combina notas cítricas vibrantes en la salida, seguidas por un corazón especiado y afrutado, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma fresco y enérgico.',
    image: 'Versaceerosenergy.png',
    notes: {
      top: 'bergamota italiana, naranja sanguina, lima, mandarina verde, toronja, limón',
      middle: 'pimienta rosa, grosella negra, ámbar blanco',
      base: 'pachulí de Indonesia, almizcle, musgo de roble'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 84
  },
  {
    house: 'Versace',
    name: 'Eros Flame',
    description:
      'Una fragancia masculina de la familia olfativa Amaderada Especiada, lanzada en 2018. Combina notas cítricas y especiadas en la salida, seguidas por un corazón floral y especiado, y culmina con un fondo amaderado y dulce, ofreciendo un aroma intenso y apasionado.',
    image: 'versaceerosFlame.jpg',
    notes: {
      top: 'mandarina, pimienta negra, limón (lima ácida), chinotto, romero',
      middle: 'geranio, rosa, Pepperwood™',
      base: 'vainilla, haba tonka, sándalo, cedro de Texas, pachulí, musgo de roble'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 85
  },
  {
    house: 'Versace',
    name: 'Oud Noir',
    description:
      'Una fragancia masculina de la familia olfativa Ámbar Amaderada, lanzada en 2013. Combina notas especiadas y cítricas en la salida, seguidas por un corazón cálido y exótico, y culmina con un fondo amaderado y terroso, ofreciendo un aroma intenso y sofisticado.',
    image: 'versaceoudnoir.jpg',
    notes: {
      top: 'pimienta negra, naranja amarga, neroli',
      middle: 'azafrán, cardamomo, incienso de olíbano (franquincienso)',
      base: 'madera de oud, pachulí, Leatherwood'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 86
  },
  {
    house: 'Versace',
    name: 'Pour Femme Dylan Purple',
    description:
      'Una fragancia femenina de la familia olfativa Floral Frutal, lanzada en 2022. Combina notas cítricas y afrutadas en la salida, seguidas por un corazón floral vibrante, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma brillante y elegante.',
    image: 'versacepourfemmedylanpurpleedp.jpg',
    notes: {
      top: 'pera, naranja amarga, bergamota',
      middle: 'fresia, Pomarose, Mahonial',
      base: 'ambroxan, Iso E Super, Sylkolide, cedro de Virginia, Árbol de Belambra'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 87
  },
  {
    house: 'Versace',
    name: 'Pour Homme',
    description:
      'Una fragancia masculina de la familia olfativa Aromática Fougère, lanzada en 2008 y creada por el perfumista Alberto Morillas. Combina notas cítricas y florales en la salida, seguidas por un corazón aromático y amaderado, y culmina con un fondo cálido y almizclado, ofreciendo un aroma fresco y elegante.',
    image: 'versacepourhomme.jpg',
    notes: {
      top: 'limón (lima ácida), bergamota, neroli, rosa de Mai',
      middle: 'jacinto, esclarea, cedro, geranio',
      base: 'haba tonka, almizcle, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 88
  },
  {
    house: 'Versace',
    name: 'Versense ',
    description:
      'Una fragancia femenina de la familia olfativa Almizcle Amaderado Floral, lanzada en 2009. Combina notas cítricas y afrutadas en la salida, seguidas por un corazón floral especiado, y culmina con un fondo amaderado y almizclado, ofreciendo un aroma fresco y energizante.',
    image: 'versaceversense.png',
    notes: {
      top: 'bergamota, higo, mandarina verde, cítricos, pera',
      middle: 'azucena, jazmín, cardamomo, narciso',
      base: 'sándalo, cedro de Virginia, olivo, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 89
  },

  {
    house: 'Xerjoff',
    name: '1861 Naxos',
    description:
      'Una fragancia unisex de la familia olfativa Aromática Especiada, lanzada en 2015. Combina notas cítricas y aromáticas en la salida, seguidas por un corazón dulce y especiado, y culmina con un fondo cálido y amaderado, ofreciendo un aroma sofisticado y envolvente.',
    image: 'xerjoff1861naxos.jpg',
    notes: {
      top: 'lavanda, bergamota, limón (lima ácida)',
      middle: 'miel, canela, cachemira, jazmín sambac',
      base: 'hojas de tabaco, vainilla, haba tonka'
    },
    options: [
      { name: SizeOptions.ML5, price: 180.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 360.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 90
  },
  {
    house: 'Xerjoff',
    name: 'Erba Pura Eau de Parfum',
    description:
      'Una fragancia unisex de la familia olfativa Ámbar, lanzada en 2019. Combina notas cítricas y afrutadas en la salida, seguidas por un corazón de frutas exóticas, y culmina con un fondo de almizcle blanco, vainilla de Madagascar y ámbar, ofreciendo un aroma vibrante y sofisticado.',
    image: 'xerjofferbapura.jpg',
    notes: {
      top: 'naranja siciliana, bergamota de Calabria, limón siciliano',
      middle: 'frutas exóticas',
      base: 'almizcle blanco, vainilla de Madagascar, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 160.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 320.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 91
  },
  {
    house: 'Yves Saint Laurent',
    name: 'Libre Eau de Parfum',
    description:
      'Una fragancia femenina de la familia olfativa Ámbar Fougère, lanzada en 2019 y creada por los perfumistas Anne Flipo y Carlos Benaim. Combina notas cítricas y florales en la salida, seguidas por un corazón floral y aromático, y culmina con un fondo cálido y amaderado, ofreciendo un aroma elegante y contemporáneo.',
    image: 'yvessaintlaurentlilbreedp.webp',
    notes: {
      top: 'lavanda, mandarina, grosellas negras, petit grain',
      middle: 'lavanda, flor de azahar del naranjo, jazmín',
      base: 'vainilla de Madagascar, almizcle, cedro, ámbar gris'
    },
    options: [
      { name: SizeOptions.ML5, price: 95.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 190.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 92
  },
  {
    house: 'Yves Saint Laurent',
    name: 'MYSLF Eau de Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Floral Amaderada, lanzada en 2023. Combina notas cítricas y frescas en la salida, seguidas por un corazón floral vibrante, y culmina con un fondo amaderado y sensual, ofreciendo un aroma moderno y versátil.',
    image: 'yvessaintlaurentmyslfedp.webp',
    notes: {
      top: 'bergamota de Calabria, vert de bergamota',
      middle: 'flor de naranjo de Túnez',
      base: 'Ambrofix™, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 93
  },
  {
    house: 'Yves Saint Laurent',
    name: 'Y Eau de Parfum',
    description:
      'Una fragancia masculina de la familia olfativa Aromática Fougère, lanzada en 2018 y creada por el perfumista Dominique Ropion. Combina notas frescas y afrutadas en la salida, seguidas por un corazón herbal y floral, y culmina con un fondo amaderado y especiado, ofreciendo un aroma moderno y sofisticado.',
    image: 'yvessaintlaurentyedp.webp',
    notes: {
      top: 'manzana, jengibre, bergamota',
      middle: 'salvia, bayas de enebro, geranio',
      base: 'amberwood, haba tonka, cedro, vetiver, incienso de olíbano'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 94
  },
  {
    id: 95,
    house: 'Lattafa',
    name: 'Fakhar Rose',
    description:
      'Una fragancia femenina de la familia olfativa Floral, lanzada en 2021. Combina notas frutales y florales en la salida, un corazón rico en flores blancas, y culmina con una base cálida y almizclada, ofreciendo un aroma sofisticado y envolvente.',
    image: 'lattafafakhar.jpg',
    notes: {
      top: 'frutas, azucena, granada, aldehídos',
      middle: 'nardos, jazmín, gardenia, ylang-ylang, madreselva, rosa, peonía',
      base: 'vainilla, almizcle blanco, sándalo, ambroxan'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 96,
    house: 'Grandeur',
    name: 'Aura Pink',
    description:
      'Una fragancia femenina de la familia olfativa Oriental Floral. Combina notas frutales en la salida, un corazón floral seductor y una base cálida y ambarada, ofreciendo un aroma encantador y sofisticado.',
    image: 'grandeur_pink_aura.avif',
    notes: {
      top: 'frambuesa, lichi, grosella negra',
      middle: 'rosa, magnolia, benjuí',
      base: 'ámbar, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 97,
    house: 'Grandeur',
    name: 'Aura Pour Femme',
    description:
      'Una fragancia femenina de la familia olfativa Ámbar Amaderada, que combina notas florales y amaderadas para ofrecer un aroma encantador y sofisticado.',
    image: 'grandeur_aura_pour_femme.jpg',
    notes: {
      top: 'violeta',
      middle: 'peonía, jazmín',
      base: 'sándalo, cachemira, vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 98,
    house: 'Maison Alhambra',
    name: 'Jean Lowe Matière',
    description:
      'Inspirada en Matière Noire de Louis Vuitton, esta fragancia ofrece una experiencia olfativa rica y envolvente. Las notas de salida presentan un acorde dulce de jarabe de grosella negra y notas acuáticas, que aportan frescura y vitalidad. En el corazón, un bouquet floral compuesto por rosa, ciclamen, narciso y jazmín sambac añade profundidad y elegancia. La base combina la calidez del oud, el pachulí y el incienso, brindando una estela duradera y sofisticada.',
    image: 'maison_alhambra_jean_lowe_matiere.jpg',
    notes: {
      top: 'jarabe de grosella negra, notas acuáticas',
      middle: 'rosa, ciclamen, narciso, jazmín sambac',
      base: 'madera de oud, pachulí, incienso'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 99,
    house: 'Bharara',
    name: 'Rohit Delicate',
    description:
      'Ofrece una deliciosa sinfonía de notas exóticas y dulces. La fragancia se abre con el aroma vibrante y jugoso de la mandarina, acompañado de una mezcla de frutas tropicales que te transportan instantáneamente a un paraíso exuberante. En el corazón, florece con el encanto embriagador de la orquídea y el heliotropo, añadiendo una riqueza floral que es a la vez delicada y cautivadora. La faceta gourmand emerge con el delicioso aroma del postre de frutos rojos, que se mezcla perfectamente con la cremosa vainilla para crear una dulzura deliciosa. A medida que la fragancia se seca, revela una base cálida y sensual de almizcle y sándalo, dejando una impresión duradera que es a la vez reconfortante y sofisticada.',
    image: 'bharara_rohit_delicate.jpg',
    notes: {
      top: 'mandarina, frutas tropicales',
      middle: 'orquídea, heliotropo',
      base: 'postre de frutos rojos, vainilla, almizcle, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 100,
    house: 'Maison Alhambra',
    name: 'Glossy',
    description:
      'Esta fragancia combina notas frutales y especiadas en la salida, un corazón floral de jazmín y rosa, y una base cálida de vainilla, almizcle blanco, pachulí y cedro, creando un aroma sofisticado y envolvente.',
    image: 'maison_alhambra_glossy.jpg',
    notes: {
      top: 'pera, pimienta rosa, bergamota',
      middle: 'jazmín, rosa',
      base: 'vainilla, almizcle blanco, pachulí, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 101,
    house: 'Lattafa',
    name: 'Tharwah Silver',
    description:
      'Esta fragancia se abre con notas frescas de menta y bergamota, que aportan una sensación revitalizante. En el corazón, la lavanda y la salvia aportan un toque aromático y herbal, brindando profundidad y carácter. La base combina almizcle, vetiver y cedro, ofreciendo un fondo cálido y amaderado que equilibra la frescura inicial.',
    image: 'lattafa_tharwah_silver.jpg',
    notes: {
      top: 'menta, bergamota',
      middle: 'lavanda, salvia esclarea',
      base: 'almizcle, vetiver, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 102,
    house: 'Grandeur',
    name: 'Elite Florist',
    description:
      'Fragancia femenina que captura la esencia de un jardín en plena floración. Se abre con la frescura vibrante de la peonía, que aporta una nota inicial ligera y aireada. En el corazón, la rosa y el osmanthus se entrelazan, ofreciendo un bouquet floral rico y sofisticado. La base de sándalo añade profundidad y calidez, creando un aroma equilibrado que es tanto elegante como acogedor. Esta fragancia es ideal para mujeres modernas que buscan un perfume que combine frescura floral con una base amaderada suave, perfecto para el uso diario o eventos especiales.',
    image: 'grandeur_elite_florist.jpg',
    notes: {
      top: 'peonía',
      middle: 'rosa, osmanthus',
      base: 'sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 103,
    house: 'Lattafa',
    name: 'Badee Al Oud Noble Blush',
    description:
      'Fragancia que evoca una fantasía dulce y soñadora. Se abre con una nota de salida de leche de rosas, que aporta una suavidad floral y cremosa. En el corazón, el merengue y la almendra se combinan para ofrecer una dulzura gourmand irresistible. La base de vainilla, sándalo y almizcle proporciona calidez y profundidad, dejando una estela aterciopelada y envolvente.',
    image: 'lattafa_badee_al_oud_noble_blush.webp',
    notes: {
      top: 'leche de rosas',
      middle: 'merengue, almendra',
      base: 'vainilla, sándalo, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 104,
    house: 'Amaran',
    name: 'Voca Celebrity',
    description:
      'Diseñado para mujeres que abrazan su fuerza, gracia y la belleza de ser auténticamente ellas mismas, esta fragancia se abre con notas de salida de jazmín sambac, aportando una frescura floral intensa. En el corazón, el cashmeran y la rosa turca añaden una riqueza y profundidad aterciopelada. La base de vainilla y ámbar proporciona una calidez duradera, envolviendo los sentidos en una estela sofisticada y elegante.',
    image: 'amaran_voca_celebrity.webp',
    notes: {
      top: 'jazmín sambac',
      middle: 'cashmeran, rosa turca',
      base: 'vainilla, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 105,
    house: 'Amaran',
    name: 'Voca Pink',
    description:
      'Diseñado para aquellas que combinan suavidad con fortaleza y elegancia con audacia, este perfume se abre con notas de manzana Pink Lady y jazmín, ofreciendo una frescura frutal y floral. En el corazón, las notas de chicle y caramelo aportan una dulzura juguetona y juvenil. La base de ámbar, haba tonka y sándalo proporciona calidez y profundidad, dejando una estela envolvente y sofisticada.',
    image: 'amaran_voca_pink.webp',
    notes: {
      top: 'manzana Pink Lady, jazmín',
      middle: 'chicle, caramelo',
      base: 'ámbar, haba tonka, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 106,
    house: 'Amaran',
    name: 'Voca Touch',
    description:
      'Esta fragancia se abre con notas vibrantes de fresa, bergamota y almendra amarga, que aportan una frescura afrutada y ligeramente dulce. En el corazón, la peonía y el ylang-ylang se entrelazan para ofrecer un bouquet floral sofisticado y femenino. La base combina la calidez de la vainilla, el haba tonka y la cumarina, proporcionando una estela duradera y envolvente que deja una impresión memorable.',
    image: 'amaran_voca_touch.webp',
    notes: {
      top: 'fresa, bergamota, almendra amarga',
      middle: 'peonía, ylang-ylang',
      base: 'vainilla, haba tonka, cumarina'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 107,
    house: 'Dumont',
    name: 'Nitro Red',
    description:
      'Nitro Red de Dumont es una fragancia de la familia olfativa Aromática Frutal para hombres, lanzada en 2020. Esta fragancia se abre con notas frescas de manzana, lavanda y bergamota, que aportan una sensación revitalizante. En el corazón, la sandía, el cedro y el cálamo aromático se combinan para ofrecer un toque acuático y amaderado. La base está compuesta por ámbar, sándalo y pachulí, proporcionando una calidez duradera y una profundidad sofisticada.',
    image: 'dumont_nitro_red.webp',
    notes: {
      top: 'manzana, lavanda, bergamota',
      middle: 'sandía, cedro, cálamo aromático',
      base: 'ámbar, sándalo, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 108,
    house: 'Lattafa',
    name: 'Vintage Radio',
    description:
      'Vintage Radio de Lattafa es una fragancia unisex de la familia olfativa Oriental Amaderada, lanzada en 2023. Esta fragancia nostálgica te transporta a tiempos más sencillos y elegantes, evocando la magia de sentarse junto a una radio antigua iluminada por el cálido resplandor de sus tubos. Se abre con notas de salida de lavanda, salvia y bergamota, que aportan una frescura aromática y cítrica. En el corazón, la ciruela, el palo santo y la pimienta negra se combinan para ofrecer un toque afrutado, amaderado y especiado. La base está compuesta por sándalo y madera de oud, proporcionando una calidez duradera y una profundidad sofisticada.',
    image: 'lattafa_vintage_radio.jpg',
    notes: {
      top: 'lavanda, salvia, bergamota',
      middle: 'ciruela, palo santo, pimienta negra',
      base: 'sándalo, madera de oud'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 109,
    house: 'Versace',
    name: 'Pour Femme Dylan Blue',
    description:
      'Esta esencia es un tributo a la feminidad, fuerte, sensual y refinada, creada para una mujer que conoce el poder de su sensualidad y de su mente. Se abre con notas frescas y afrutadas de grosella negra, manzana verde, trébol blanco, nomeolvides y shiso (menta púrpura). El corazón floral combina durazno (melocotón), petalia, rosa silvestre, rosa y jazmín, aportando una riqueza y profundidad aterciopelada. La base está compuesta por almizcle, maderas blancas, styrax y pachulí, proporcionando una calidez duradera y una profundidad sofisticada.',
    image: 'versace_dylan_blue_pour_femme.jpg',
    notes: {
      top: 'grosella negra, manzana verde, trébol blanco, nomeolvides, shiso (menta púrpura)',
      middle: 'durazno (melocotón), petalia, rosa silvestre, rosa, jazmín',
      base: 'almizcle, maderas blancas, styrax, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },

  {
    id: 110,
    house: 'Lancôme',
    name: "La Vie Est Belle L'Elixir",
    description:
      'Esta esencia celebra la liberación y la autoconfianza, abriendo con notas chispeantes de frambuesa y bergamota de Calabria, que aportan una frescura afrutada. En el corazón, las hojas de violeta y la rosa se entrelazan para ofrecer un bouquet floral sofisticado y femenino. La base combina la calidez de la manteca de cacao, el acorde de cuero y la madera de cedro de Virginia, proporcionando una estela duradera y envolvente que deja una impresión memorable.',
    image: 'lancome_la_vie_est_belle_lelixir.jpg',
    notes: {
      top: 'frambuesa, licor, bergamota de Calabria',
      middle: 'hojas de violeta, rosa',
      base: 'manteca de cacao, acorde de cuero, madera de cedro de Virginia'
    },
    options: [
      { name: SizeOptions.ML5, price: 110.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 220.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 111,
    house: 'Lattafa',
    name: 'Mayar Cherry Intense',
    description:
      'Esta esencia cautivadora se abre con una explosión fresca de fresa y bergamota, creando una introducción vibrante y jugosa. En el corazón, se revela la rica e indulgente esencia de mermelada de cereza y cacao, añadiendo dulzura y profundidad a la composición. Finalmente, las notas de fondo de vainilla, pachulí y ámbar proporcionan un acabado cálido y cautivador que perdura bellamente en la piel.',
    image: 'lattafa_mayar_cherry_intense.jpg',
    notes: {
      top: 'fresa, bergamota',
      middle: 'mermelada de cereza, cacao',
      base: 'vainilla, pachulí, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 112,
    house: 'Dolce & Gabbana',
    name: 'Devotion Eau de Parfum',
    description:
      'Esta esencia cautivadora se abre con una nota luminosa de limón confitado, que aporta una frescura dulce y cítrica. En el corazón, la flor de azahar del naranjo se combina con la panacota y el ron, creando un acorde cremoso y embriagador. La base está dominada por la vainilla, que proporciona una calidez envolvente y duradera.',
    image: 'dolce_gabbana_devotion_edp.jpg',
    notes: {
      top: 'limón confitado',
      middle: 'flor de azahar del naranjo, panacota, ron',
      base: 'vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 113,
    house: 'Hugo Boss',
    name: 'Boss Bottled Triumph Elixir',
    description:
      'Esta esencia se caracteriza por su aroma amaderado y ahumado, ofreciendo una experiencia olfativa sofisticada y masculina. Se abre con notas de hoja de violeta, que aportan una frescura verde y sutil. En el corazón, el vetiver añade profundidad y un carácter terroso. La base está dominada por el patchouli, proporcionando una calidez terrosa y persistente.',
    image: 'hugo_boss_boss_bottled_triumph_elixir.jpg',
    notes: {
      top: 'hoja de violeta',
      middle: 'vetiver',
      base: 'patchouli'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 114,
    house: 'Hugo Boss',
    name: 'Boss Bottled Parfum',
    description:
      'Esta esencia sofisticada se abre con notas de salida de incienso de olíbano (franquincienso) y mandarina, que aportan una frescura especiada. En el corazón, se encuentran el árbol de la higuera y la raíz de lirio, ofreciendo una profundidad amaderada y terrosa. La base está compuesta por cedro y cuero, proporcionando una calidez intensa y duradera.',
    image: 'hugo_boss_boss_bottled_parfum.jpg',
    notes: {
      top: 'incienso de olíbano (franquincienso), mandarina',
      middle: 'árbol de la higuera, raíz de lirio',
      base: 'cedro, cuero'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 115,
    house: 'Viktor & Rolf',
    name: 'SpiceBomb Extreme',
    description:
      'Esta esencia intensa y seductora se abre con una explosión de lavanda aromática, combinada con especias picantes como comino, canela y azafrán. En el corazón, las notas de tabaco y bourbon se fusionan con la calidez de la vainilla, creando una estela duradera y envolvente.',
    image: 'viktor_rolf_spicebomb_extreme.webp',
    notes: {
      top: 'lavanda, comino, canela, azafrán',
      middle: 'tabaco, bourbon',
      base: 'vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 116,
    house: 'Azzaro',
    name: 'The Most Wanted Eau de Toilette Intense',
    description:
      'Es una fragancia de la familia olfativa Fougère Amaderada para hombres. Esta esencia audaz y carismática se abre con una nota vibrante de bergamota verde mediterránea, seguida por un corazón de lavanda ardiente que aporta intensidad y profundidad. En el fondo, un acorde de licor de musgo añade una calidez terrosa y seductora, creando una estela inolvidable.',
    image: 'azzaro_the_most_wanted_intense.jpg',
    notes: {
      top: 'bergamota',
      middle: 'lavanda',
      base: 'licor, musgo'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 117,
    house: 'Calvin Klein',
    name: 'CK One',
    description:
      'Esta esencia fresca y juvenil se abre con notas vibrantes de piña, mandarina, papaya, bergamota, cardamomo y limón. En el corazón, se despliegan acordes florales de nuez moscada, violeta, raíz de lirio, jazmín, lirio de los valles, rosa y fresia. La base combina sándalo, ámbar, almizcle, cedro, musgo de roble, té verde y acordes verdes, creando una estela limpia y versátil.',
    image: 'calvin_klein_ck_one.jpeg',
    notes: {
      top: 'piña, mandarina, papaya, bergamota, cardamomo, limón',
      middle: 'nuez moscada, violeta, raíz de lirio, jazmín, lirio de los valles, rosa, fresia',
      base: 'sándalo, ámbar, almizcle, cedro, musgo de roble, té verde, acordes verdes'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 118,
    house: 'Calvin Klein',
    name: 'CK One Shock For Her',
    description:
      'Esta esencia audaz y seductora se abre con notas vibrantes de flor de pasionaria, amapola roja y peonía. En el corazón, se despliegan acordes de chocolate mexicano, zarzamora, narciso y jazmín, aportando una dulzura intrigante. La base combina vainilla, almizcle, ámbar y pachulí, creando una estela cálida y envolvente.',
    image: 'calvin_klein_ck_one_shock_for_her.jpg',
    notes: {
      top: 'flor de pasionaria, amapola roja, peonía',
      middle: 'chocolate mexicano, zarzamora, narciso, jazmín',
      base: 'vainilla, almizcle, ámbar, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 119,
    house: 'Calvin Klein',
    name: 'CK One Shock For Him',
    description:
      'Fragancia atrevida y juvenil que rompe con la frescura habitual de la línea CK One, optando por un perfil más oscuro y especiado. Su apertura combina la energía cítrica de la clementina con el frescor de la lavanda y un toque inesperado de pepino. En el corazón, las especias toman protagonismo con un mix de cardamomo, pimienta y albahaca, aportando un carácter vibrante y ligeramente terroso. La base es cálida y adictiva, con un acorde de tabaco dulce fusionado con ámbar y pachulí, dejando una estela sensual y envolvente. Ideal para quienes buscan un aroma moderno y seductor sin perder versatilidad.',
    image: 'calvin_klein_ck_one_shock_for_him.webp',
    notes: {
      top: 'clementina, lavanda, pepino',
      middle: 'cardamomo, pimienta, albahaca',
      base: 'tabaco, ámbar, pachulí, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 120,
    house: 'Al Haramain',
    name: 'Dubai Night',
    description:
      'Fragancia opulenta y misteriosa que evoca la energía vibrante de las noches en Dubái. Su inicio es especiado y exótico, con un toque de azafrán y resinas que se combinan con la frescura cítrica de la bergamota. A medida que evoluciona, el oud toma protagonismo, acompañado por una rosa aterciopelada y un matiz floral elegante que aporta profundidad. La base es cálida y envolvente, con ámbar y haba tonka que suavizan la intensidad del oud, mientras el almizcle blanco y el musgo de roble le dan un toque sofisticado. Es una fragancia intensa y seductora, ideal para quienes buscan un aroma con presencia y personalidad.',
    image: 'al_haramain_dubai_night.webp',
    notes: {
      top: 'azafrán, bergamota, resina de elemi',
      middle: 'oud, rosa de Bulgaria, lirio de los valles',
      base: 'haba tonka, ámbar, almizcle blanco, musgo de roble'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 121,
    house: 'Armaf',
    name: 'Club de Nuit Precieux',
    description:
      'Fragancia elegante y moderna que combina lo mejor de los cítricos vibrantes con una base cálida y envolvente. Desde el primer instante, su salida brillante de limón, bergamota y piña despierta los sentidos con un frescor dulce y chispeante, complementado por un toque especiado de pimientas. A medida que evoluciona, las notas amaderadas y florales del corazón suavizan la composición, dando paso a una base rica y sensual de ámbar, vainilla y cuero. Con un equilibrio entre frescura, dulzura y profundidad, esta fragancia es perfecta para quienes buscan un aroma versátil con carácter y sofisticación.',
    image: 'armaf_club_de_nuit_precieux.jpg',
    notes: {
      top: 'piña, limón, pera, caramelo, bergamota, pimienta rosa, pimienta negra',
      middle: 'musgo de roble, maderas blancas, anís, jazmín, lirio de los valles',
      base: 'ambroxan, ámbar, vainilla, almizcle blanco, cuero, cedro, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 95.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 190.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 122,
    house: 'Carolina Herrera',
    name: '212 Men Heroes Forever Young',
    description:
      'Fragancia llena de energía y rebeldía, diseñada para quienes viven el momento sin miedo a ser auténticos. Su apertura es vibrante y chispeante, con una combinación jugosa de pera y el picante fresco del jengibre, que aporta dinamismo desde el primer instante. En el corazón, el geranio y la salvia añaden un toque verde y aromático, dándole equilibrio y modernidad. La base se asienta con una mezcla de cuero y almizcle, creando un fondo cálido y masculino que deja una estela limpia y ligeramente sensual. Es un aroma versátil y juvenil, ideal para quienes buscan un perfume que refleje actitud y frescura a la vez.',
    image: 'carolina_herrera_212_men_heroes_forever_young.jpg',
    notes: {
      top: 'pera, jengibre',
      middle: 'geranio, salvia',
      base: 'almizcle, cuero'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 123,
    house: 'Issey Miyake',
    name: "L'Eau D'Issey",
    description:
      'Es la representación perfecta de frescura y elegancia atemporal. Inspirada en la pureza del agua, su apertura combina la suavidad del loto y el melón con un toque de fresia, evocando la sensación de una brisa cristalina. En el corazón, las flores blancas como el lirio de los valles y la peonía le aportan un carácter delicado pero vibrante, mientras que su base de almizcle y maderas suaves envuelve la piel con una calidez sutil y sofisticada. Es un perfume versátil y ligero, ideal para quienes buscan una fragancia limpia, serena y con un aire refinado.',
    image: 'issey_miyake_leau_dissey.jpg',
    notes: {
      top: 'loto, melón, fresia, agua de rosas, calone',
      middle: 'lirio de los valles, peonía, clavel',
      base: 'almizcle, nardos, cedro, sándalo, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 124,
    house: 'Issey Miyake',
    name: "L'Eau d'Issey Pour Homme",
    description:
      "L'Eau d'Issey Pour Homme es una fragancia que encapsula la esencia de la frescura y la pureza. Desde su lanzamiento en 1994, se ha convertido en un clásico atemporal para el hombre moderno. La apertura es una explosión cítrica vibrante, dominada por el yuzu, un cítrico japonés que aporta una frescura única y chispeante. A medida que evoluciona, emergen notas especiadas y amaderadas que añaden profundidad y carácter, mientras que una base de almizcle y maderas preciosas proporciona una calidez sutil y duradera. Es una fragancia versátil y equilibrada, perfecta para el uso diario y adecuada para cualquier ocasión.",
    image: 'issey_miyake_leau_dissey_pour_homme.webp',
    notes: {
      top: 'yuzu, limón, bergamota, estragón',
      middle: 'nuez moscada, lirio de los valles, cilantro, geranio',
      base: 'almizcle, sándalo, cedro, vetiver, tabaco'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 125,
    house: 'Michael Malul',
    name: 'Vanilla +Creme for Women',
    description:
      'Fragancia reconfortante y envolvente, perfecta para quienes aman los aromas dulces pero equilibrados. Su salida es jugosa y luminosa, con la frescura de la pera y el toque vibrante del pomelo rosado. A medida que evoluciona, un corazón floral cremoso de jazmín y rosa le aporta un aire femenino y delicado. Sin embargo, el verdadero protagonista es su fondo, donde la vainilla y el caramelo se fusionan en una mezcla irresistible, suavizada por un toque almizclado que la hace más sofisticada. Es un aroma cálido y acogedor, ideal para días frescos o momentos en los que simplemente quieres sentirte envuelta en dulzura.',
    image: 'michael_malul_vanilla_creme.jpg',
    notes: {
      top: 'pera, grosella blanca, pomelo rosado',
      middle: 'jazmín sambac, rosa búlgara, flor de almendro',
      base: 'vainilla, caramelo, almizcle, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 126,
    house: 'Michael Malul',
    name: 'Sangria + Saffron',
    description:
      'Inspirada en la sofisticación de una noche de cócteles con un toque exótico. Su apertura es chispeante y jugosa, con una combinación de manzana verde y naranja que aporta frescura y energía, mientras que el azafrán le da un matiz especiado y lujoso. A medida que evoluciona, emergen notas de frambuesa y rosa damascena, creando un corazón afrutado y floral con un aire seductor. Finalmente, la base se asienta con ámbar gris y gamuza, envolviendo la fragancia en una calidez aterciopelada que deja una estela elegante y envolvente. Es ideal para quienes buscan un aroma moderno, versátil y con carácter.',
    image: 'michael_malul_sangria_saffron.webp',
    notes: {
      top: 'manzana verde, naranja, azafrán',
      middle: 'frambuesa, rosa damascena, jazmín, lirio de los valles',
      base: 'ámbar gris, gamuza'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 127,
    house: 'Jean Paul Gaultier',
    name: 'Le Beau Flower Edition',
    description:
      'Fragancia que encapsula la esencia de un edén fantástico y seductor. Al aplicarla, se percibe una explosión vibrante de kumquat jugoso y limón ácido, aportando una frescura cítrica que despierta los sentidos. A medida que evoluciona, el corazón revela la intensidad embriagadora de las hojas de violeta, añadiendo una faceta floral y misteriosa. Finalmente, la base de cashmeran envuelve la composición con una calidez amaderada y envolvente, dejando una estela sensual y duradera. Es una fragancia ideal para quienes buscan una experiencia olfativa que combine frescura, profundidad y un toque de misterio.',
    image: 'jean_paul_gaultier_le_beau_flower_edition.webp',
    notes: {
      top: 'kumquat, limón',
      middle: 'hojas de violeta',
      base: 'cashmeran'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 128,
    house: 'Maison Alhambra',
    name: 'Jean Lowe Azure',
    description:
      'Fragancia que evoca la frescura y elegancia de una brisa marina en un día soleado. Ideal para quienes buscan una fragancia versátil que transita con naturalidad desde el día hasta la noche, Azure captura la esencia de la serenidad y el lujo en cada gota.',
    image: 'maison_alhambra_azure.webp',
    notes: {
      top: 'bergamota, mandarina',
      middle: 'jazmín, cedro',
      base: 'ámbar gris, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 129,
    house: 'Maison Alhambra',
    name: 'Jean Lowe Fraiche',
    description:
      'Al aplicarla, se percibe una apertura vibrante con notas cálidas y resinosas de ládano, entrelazadas con la profundidad del pachulí y la riqueza cremosa del sándalo, creando una base amaderada y envolvente. A medida que evoluciona, la dulzura refrescante del melón se armoniza con las delicadas notas florales de jazmín, mientras que el jengibre añade un sutil toque especiado y la nuez moscada aporta una calidez acogedora. Finalmente, la elegancia amaderada del cedro se combina con la rica dulzura del ámbar, dejando una estela duradera y equilibrada. Es una fragancia adecuada tanto para ocasiones formales como para el uso diario, aportando un toque de distinción en cualquier momento.',
    image: 'maison_alhambra_fraiche.jpg',
    notes: {
      top: 'ládano, pachulí, sándalo',
      middle: 'melón, jazmín, jengibre, nuez moscada',
      base: 'cedro, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 130,
    house: 'Maison Alhambra',
    name: 'Jean Lowe Vibe',
    description:
      'Una explosión de frescura y vitalidad, perfecta para quienes disfrutan de fragancias luminosas y energizantes. Su inicio es chispeante y efervescente, con un toque cítrico que despierta los sentidos al instante. A medida que evoluciona, se percibe un equilibrio entre dulzura frutal y matices herbales, aportando un aire despreocupado y moderno. En el fondo, una cremosidad envolvente suaviza la composición, dejando una estela sofisticada y ligeramente adictiva. Es el compañero ideal para los días soleados o cualquier momento en el que quieras llevar contigo una sensación de frescura y dinamismo.',
    image: 'maison_alhambra_jean_lowe_vibe.webp',
    notes: {
      top: 'cidra, limón, naranja, menta, grosella negra, cilantro',
      middle: 'albaricoque, albahaca, semillas de zanahoria, rosa de mayo',
      base: 'higo, dátiles, ambreta'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 131,
    house: 'Lattafa',
    name: 'Art of Nature II',
    description:
      'Art of Nature II es una fragancia que captura la esencia del equilibrio entre frescura y calidez. Su apertura es luminosa y llena de energía, evocando la sensación de un amanecer vibrante. A medida que evoluciona, la composición se vuelve más compleja, con un contraste intrigante entre toques especiados y un fondo cremoso y envolvente. La base aporta una profundidad sofisticada, con una estela seductora y duradera que deja huella. Es una fragancia versátil, perfecta para quienes buscan un aroma con carácter y elegancia en cualquier ocasión.',
    image: 'lattafa_art_of_nature_ii.jpg',
    notes: {
      top: 'bergamota, olíbano, mandarina, manzana',
      middle: 'flor de azahar, rosa, cardamomo',
      base: 'vainilla, ambroxán, madera de guayaco, cedro, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 132,
    house: 'Armaf',
    name: 'Yum Yum',
    description:
      'Fragancia que evoca la dulzura y la frescura de un postre afrutado en una tarde de verano. Su inicio es una explosión jugosa y vibrante que despierta los sentidos con una mezcla de frutas cítricas y bayas silvestres. A medida que se desarrolla, revela un corazón floral delicado que añade un toque de elegancia y feminidad. Finalmente, la fragancia se asienta en una base cálida y envolvente, dejando una estela suave y aterciopelada que perdura en la piel. Es una elección perfecta para quienes buscan un aroma dulce pero sofisticado, ideal para el uso diario y ocasiones especiales.',
    image: 'armaf_yum_yum.jpg',
    notes: {
      top: 'cereza, bayas silvestres, bergamota, naranja',
      middle: 'vainilla, flores blancas, rosa',
      base: 'notas empolvadas, ámbar, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 133,
    house: 'Hugo Boss',
    name: 'Boss Bottled Unlimited',
    description:
      'Fragancia que encapsula la energía y la frescura de un día vibrante. Su composición ofrece una mezcla revitalizante que inspira confianza y dinamismo. Ideal para el hombre moderno que busca una esencia que lo acompañe en sus desafíos diarios, aportando una sensación de renovación y vigor.',
    image: 'hugo_boss_boss_bottled_unlimited.jpeg',
    notes: {
      top: 'menta, hojas de violeta, pomelo',
      middle: 'piña, canela, rosa',
      base: 'láudano, sándalo, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 134,
    house: 'Armaf',
    name: 'Odyssey Dubai Chocolat',
    description:
      'Envuelve los sentidos en una experiencia dulce y opulenta, ideal para quienes disfrutan de aromas intensos y sofisticados. Desde el primer instante, despliega una calidez envolvente que recuerda a un postre artesanal, con un toque de especias y un acorde achocolatado que le aporta un carácter indulgente. A medida que evoluciona, la fragancia se torna más profunda y adictiva, con una base amaderada y cremosa que refuerza su elegancia y persistencia en la piel. Es perfecta para quienes buscan una esencia audaz y distintiva, ideal para climas fríos o para destacar en noches especiales.',
    image: 'armaf_odyssey_dubai_chocolat.png',
    notes: {
      top: 'café, pistacho, praliné, knafeh, avellana',
      middle: 'chocolate, vainilla, cardamomo',
      base: 'caramelo, haba tonka, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 135,
    house: 'Bharara',
    name: 'Queen',
    description:
      'Fragancia que exuda elegancia y sofisticación con un equilibrio perfecto entre frescura y calidez. Desde el primer instante, despliega una energía radiante y vibrante que cautiva con su luminosidad. A medida que evoluciona, las notas florales envuelven la composición con una feminidad delicada pero poderosa, aportando un toque refinado y encantador. En su fase final, la fragancia se transforma en una estela cálida y seductora que se funde con la piel, dejando un rastro envolvente y memorable. Ideal para quienes buscan una esencia distintiva que refleje seguridad y estilo en cada ocasión.',
    image: 'bharara_queen.jpg',
    notes: {
      top: 'bergamota, limón, flores transparentes',
      middle: 'flores blancas, lirio de los valles, rosa, violeta',
      base: 'caramelo, vainilla, ámbar, pachulí, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 136,
    house: 'Rasasi',
    name: 'Hawas Elixir',
    description:
      'Fragancia intensa y elegante que equilibra frescura con profundidad. Su inicio cítrico es chispeante y vibrante, marcando una presencia luminosa desde el primer instante. Conforme evoluciona, aparecen especias cálidas y un toque aromático que le otorgan carácter y sofisticación. La base amaderada y envolvente completa la experiencia con una estela duradera, sensual y refinada. Ideal para destacar en climas frescos o noches especiales.',
    image: 'rasasi_hawas_elixir.jpg',
    notes: {
      top: 'bergamota, limón, mandarina',
      middle: 'cardamomo, canela, lavanda',
      base: 'ámbar, almizcle, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 137,
    house: 'Guerlain',
    name: 'Aqua Allegoria Mandarine Basilic',
    description:
      'Captura la esencia de un jardín mediterráneo en pleno verano. Su apertura es una explosión jugosa y chispeante de cítricos que inunda los sentidos con una frescura luminosa. En el corazón, la albahaca aporta un toque verde y ligeramente especiado, creando una combinación armoniosa y revitalizante. La base suave y amaderada proporciona una profundidad sutil, dejando una estela elegante y duradera. Esta fragancia es perfecta para quienes buscan un aroma refrescante y sofisticado, ideal para los días soleados y las noches cálidas.',
    image: 'guerlain_aqua_allegoria_mandarine_basilic.webp',
    notes: {
      top: 'clementina, naranja amarga, flor de naranjo, té verde, hiedra',
      middle: 'mandarina, albahaca, manzanilla, peonía',
      base: 'sándalo, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 138,
    house: 'Parfums de Marly',
    name: 'Althaïr',
    description:
      'Althaïr es una fragancia que reinterpreta la vainilla de manera inesperada y moderna. Su apertura combina cítricos y especias, brindando una frescura luminosa y cálida. En el corazón, la vainilla Bourbon se presenta de forma majestuosa, aportando una dulzura refinada y texturizada. La base se compone de notas amaderadas y almizcladas, creando una estela adictiva y duradera. Es una elección perfecta para quienes buscan una fragancia elegante y carismática que equilibre tradición y modernidad.',
    image: 'parfums_de_marly_althair.webp',
    notes: {
      top: 'flor de azahar del naranjo, bergamota, canela, cardamomo',
      middle: 'vainilla Bourbon, elemí',
      base: 'madera de gaiac, ambrox, praliné, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 205.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 410.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 139,
    house: 'Ariana Grande',
    name: 'Cloud 2.0 Intense',
    description:
      'Versión más profunda y envolvente del icónico aroma de Ariana Grande. Desde el primer instante, despliega una dulzura cremosa que envuelve los sentidos, con matices frutales y un toque floral que aportan frescura y feminidad. A medida que evoluciona, la fragancia revela una base cálida y amaderada, creando una estela sensual y duradera. Es una elección ideal para quienes buscan un aroma dulce y sofisticado que destaque en cualquier ocasión.',
    image: 'ariana_grande_cloud_2_0_intense.webp',
    notes: {
      top: 'lavanda, bergamota, pera',
      middle: 'crema batida, praliné, coco, orquídea de vainilla',
      base: 'cashmeran, ambroxan, almizcle, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 140,
    house: 'Rasasi',
    name: 'Hawas Fire',
    description:
      'Fusiona la frescura marina con una calidez ambarina, creando una experiencia olfativa intensa y sofisticada. Su apertura herbal y aromática da paso a un corazón floral y acuático, mientras que la base combina notas minerales y ámbar gris, dejando una estela duradera y envolvente. Ideal para quienes buscan un aroma distintivo que equilibre frescura y profundidad.',
    image: 'rasasi_hawas_fire.webp',
    notes: {
      top: 'esclarea',
      middle: 'jazmín egipcio, notas marinas',
      base: 'ámbar, ámbar gris, notas minerales'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 141,
    house: 'Armaf',
    name: 'Caballo Pour Homme',
    description:
      'Fragancia que combina frescura cítrica con una base amaderada y almizclada, creando una experiencia olfativa sofisticada y duradera. Su apertura vibrante da paso a un corazón especiado y floral, culminando en una base cálida que aporta profundidad y elegancia. Ideal para quienes buscan un aroma distintivo que equilibre frescura y calidez.',
    image: 'armaf_caballo_pour_homme.jpg',
    notes: {
      top: 'toronja (pomelo), limón (lima ácida), bergamota',
      middle: 'jengibre, violeta, almizcle ambreta',
      base: 'ambroxan, pachulí, almizcle, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 142,
    house: 'Ralph Lauren',
    name: 'Polo 67',
    description:
      'Fresca y cítrica con un corazón aromático y una base amaderada. Su inicio vibrante da paso a un corazón especiado y floral, culminando en una base cálida que aporta profundidad y elegancia. Ideal para quienes buscan un aroma distintivo que equilibre frescura y calidez.',
    image: 'ralph_lauren_polo_67.webp',
    notes: {
      top: 'bergamota, piña, limón',
      middle: 'salvia, enebro, escaramujo',
      base: 'vetiver, pachulí, vara de oro'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 143,
    house: 'Billie Eilish',
    name: 'Eilish',
    description:
      'Fragancia que envuelve los sentidos con su dulzura cálida y reconfortante. Desde la primera aplicación, se percibe una mezcla de notas azucaradas y frutales que evocan una sensación acogedora. A medida que evoluciona, se despliegan matices cremosos y especiados que aportan profundidad y carácter. La base amaderada y almizclada proporciona una estela suave y duradera, haciendo de esta fragancia una elección ideal para quienes buscan un aroma dulce y envolvente.',
    image: 'billie_eilish_eilish.jpeg',
    notes: {
      top: 'pétalos azucarados, mandarina, bayas rojas',
      middle: 'vainilla cremosa, especias suaves, cacao',
      base: 'almizcles cálidos, haba tonka, maderas elegantes'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 144,
    house: 'Paris Corner',
    name: 'Coconut Lagoon',
    description:
      'Evoca la esencia de un paraíso tropical. Su apertura cítrica y vibrante da paso a un corazón jugoso y dulce, culminando en una base cremosa y reconfortante. Es una elección ideal para quienes buscan un aroma fresco y exótico que transporte a playas soleadas y brisas marinas.',
    image: 'paris_corner_coconut_lagoon.jpg',
    notes: {
      top: 'limón, mandarina, bergamota',
      middle: 'manzana, sandía, caramelo',
      base: 'vainilla, coco'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 145,
    house: 'Lattafa',
    name: 'Art of Universe',
    description:
      'Combina una apertura cítrica y especiada con un corazón frutal y floral, culminando en una base cálida y amaderada. Su inicio vibrante da paso a un corazón dulce y envolvente, mientras que la base aporta profundidad y elegancia. Ideal para quienes buscan un aroma distintivo que equilibre frescura y calidez.',
    image: 'lattafa_art_of_universe.webp',
    notes: {
      top: 'bergamota, mandarina, jengibre, menta',
      middle: 'pera, flor de azahar',
      base: 'almizcle, ámbar, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 146,
    house: 'Lattafa',
    name: 'Khamrah Dukhan',
    description:
      'Fusiona la tradición oriental con una intensidad moderna. Su apertura especiada y ahumada da paso a un corazón floral y resinoso, culminando en una base dulce y ambarina. Es una elección ideal para quienes buscan un aroma profundo y envolvente que destaque en climas frescos o noches especiales.',
    image: 'lattafa_khamrah_dukhan.webp',
    notes: {
      top: 'mandarina, pimienta de Jamaica, especias ahumadas',
      middle: 'cistus, flor de azahar, incienso, pachulí',
      base: 'tabaco, ámbar, haba tonka, benjuí, praliné'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 147,
    house: 'Ralph Lauren',
    name: 'Polo Blue Parfum',
    description:
      'Es una reinterpretación intensa y sofisticada del clásico acuático. Su apertura combina cítricos frescos con un acorde marino, evocando la libertad del mar al atardecer. A continuación, surgen matices aromáticos y florales que aportan elegancia y profundidad. La base amaderada y resinosa culmina con una estela cálida y masculina, perfecta para quienes buscan una fragancia refinada y duradera que acompañe tanto en ocasiones formales como informales.',
    image: 'ralph_lauren_polo_blue_parfum.webp',
    notes: {
      top: 'bergamota, mandarina, cardamomo, acorde marino',
      middle: 'lavanda, salvia, albahaca, vetiver',
      base: 'roble, incienso, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 85.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 170.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 148,
    house: 'Mancera',
    name: 'Tonka Cola',
    description:
      'Fragancia gourmand divertida y envolvente, inspirada en la frescura burbujeante de una soda especiada. Su apertura chispeante de cítricos y especias despierta los sentidos con un toque juguetón, mientras que el corazón captura la esencia de una bebida de cola con matices florales suaves. En la base, la combinación de tonka, benjuí y vainilla crea una calidez cremosa que prolonga una estela dulce y adictiva. Perfecta para días frescos o momentos en los que quieres destacar con un aroma divertido y sofisticado.',
    image: 'mancera_tonka_cola.webp',
    notes: {
      top: 'bergamota, nuez moscada, canela, cereza',
      middle: 'cola chispeante, patchouli, flor de azahar',
      base: 'tonka, benjuí, labdanum, vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 115.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 230.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    id: 149,
    house: 'Givenchy',
    name: 'Gentleman Society Ambrée',
    description:
      'Cálida y sofisticada que encarna la elegancia contemporánea con un toque de audacia. Su apertura vibra con notas especiadas y herbales que despiertan los sentidos. En el centro, una combinación floral-amaderada aporta profundidad y refinamiento, mientras que la base ambarina y ahumada deja una estela rica, sensual y duradera. Ideal para quien busca una firma olfativa distintiva y memorable en eventos nocturnos o estaciones frías.',
    image: 'givenchy_gentleman_society_ambree.jpg',
    notes: {
      top: 'salvia esclarea, bayas de enebro, nuez moscada',
      middle: 'iris, narciso, cuarteto de vetiver, sándalo',
      base: 'bálsamo de Perú, absoluto de tabaco, vainilla de Tasuki, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 85.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 170.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 150,
    house: 'Givenchy',
    name: 'Gentleman EDT Intense',
    description:
      'Elegante y moderna, pensada para el hombre refinado que busca impactar. Su apertura especiada y fresca transmite una energía limpia, mientras que el corazón floral-amaderado aporta sofisticación y profundidad. Finalmente, la base combina cedro y cumarina para dejar una estela cálida, adictiva y duradera. Ideal para ocasiones diurnas que requieran seguridad y estilo.',
    image: 'givenchy_gentleman_intense_edt.jpg',
    notes: {
      top: 'cardamomo, albahaca, bergamota',
      middle: 'iris azul, ciprés',
      base: 'cumarina, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 151,
    house: 'Valentino',
    name: 'Uomo Born in Roma Coral Fantasy',
    description:
      'Moderna y carismática que mezcla la frescura juguetona de la manzana roja con una profundidad ahumada y especiada en su base. Se siente enérgica en su apertura, evoluciona hacia un corazón aromático con salvia y geranio, y culmina en una estela cálida y profunda gracias al tabaco y las maderas. Perfecta para el hombre que busca un aroma versátil con presencia y elegancia nocturna.',
    image: 'valentino_uomo_coral_fantasy.jpg',
    notes: {
      top: 'manzana roja, bergamota, cardamomo',
      middle: 'lavanda, geranio bourbon, salvia esclarea',
      base: 'hoja de tabaco, pachulí, vetiver haitiano'
    },
    options: [
      { name: SizeOptions.ML5, price: 85.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 170.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 152,
    house: 'Giorgio Armani',
    name: 'Acqua di Gio Elixir',
    description:
      'Versión profunda y sofisticada del clásico acuático. Su apertura cítrica es vibrante, seguida de un corazón poderoso donde destaca la hoja de violeta, envuelto en un frescor marino aromático. La base se asienta en un cuero elegante y madera cálida, dejando una estela intensa, refinada y duradera. Perfecta para el hombre que busca un aroma que combine frescura oceánica con carácter y elegancia moderna.',
    image: 'giorgio_armani_acqua_di_gio_elixir.webp',
    notes: {
      top: 'bergamota, mandarina verde, nuez moscada',
      middle: 'acorde marino, hoja de violeta',
      base: 'cuero, pachulí, vetiver, ládano'
    },
    options: [
      { name: SizeOptions.ML5, price: 115.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 230.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 153,
    house: 'Carolina Herrera',
    name: 'Good Girl EDP',
    description:
      'Encarna la dualidad de lo dulce y lo atrevido. Su comienzo chispeante y sofisticado refleja confianza, mientras que el corazón floral aporta feminidad con una profundidad sensual. La base cálida y envolvente crea una estela adictiva y memorable, ideal para destacar en eventos nocturnos o en momentos especiales donde buscas dejar huella.',
    image: 'carolina_herrera_good_girl.jpg',
    notes: {
      top: 'almendra, café, bergamota, limón',
      middle: 'tuberosa, jazmín sambac, flor de azahar, rosa búlgara, lirio (orris)',
      base: 'tonka, cacao, vainilla, praline, sándalo, ámbar, almizcle, madera de cachemira, canela, pachulí, cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 100.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 200.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 154,
    house: 'Cacharel',
    name: 'Amor Amor EDT',
    description:
      'Vibrante y juvenil que celebra la pasión y la aventura. Desde la primera aplicación, despliega una sensación chispeante y frutal que despierta optimismo. En su corazón, unas flores blancas y afrutadas aportan un toque romántico y delicado. La base final se sumerge en una cálida estela gourmand, dulce y envolvente, ideal para destacar en momentos especiales o al caer la noche.',
    image: 'cacharel_amor_amor_edt.webp',
    notes: {
      top: 'grosellas negras, naranja, mandarina, pomelo, casia, bergamota',
      middle: 'rosa, chabacano, jazmín, azucena, lirio de los valles',
      base: 'vainilla, haba tonka, almizcle, ámbar, cedro de Virginia'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined
  },
  {
    id: 155,
    house: 'Coach',
    name: 'Coach Green',
    description:
      'Vibrante y refrescante, perfecta para quienes disfrutan de aromas naturales y llenos de energía. Desde el primer instante, su apertura chispeante despierta los sentidos con una frescura jugosa. A medida que evoluciona, una calidez herbaria y ligeramente terrosa aporta carácter y sofisticación, dejando una estela limpia y masculina que se siente moderna y accesible. Ideal como firma diaria para quienes buscan un aroma versátil y descomplicado.',
    image: 'coach_green.jpg',
    notes: {
      top: 'kiwi jugoso, bergamota fresca',
      middle: 'romero, geranio',
      base: 'musgo cristalino, cedro masculino'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined
  },
  {
    id: 156,
    house: 'Gulf Orchid',
    name: 'Mango Ice',
    description:
      'Fragancia vibrante y envolvente que juega con contrastes refrescantes e intensamente seductores. Su apertura chispeante despierta los sentidos con una energía helada y jugosa. A medida que evoluciona, se despliega un corazón elegante con toques florales y especiados que le aportan sofisticación. La base cierra con una calidez cremosa y golosa, dejando una estela memorable y sensual. Perfecta para quienes buscan una firma veraniega con actitud y carácter.',
    image: 'gulf_orchid_mango_ice.jpg',
    notes: {
      top: 'jengibre, mango, limón, ruibarbo',
      middle: 'ámbar, flores blancas, regaliz',
      base: 'almizcle, caramelo, nueces, vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined
  },
  {
    house: 'Afnan',
    name: '9PM Elixir',
    description:
      'Una interpretación rica y magnética de la icónica línea 9PM, diseñada para aquellos que abrazan la noche con elegancia y confianza. Se abre con una especia cálida y luminosa, que se mezcla con un corazón de cuero, lavanda y pimiento, para luego cerrar con una base cremosa y resinosa de vainilla, pachulí y ládano.',
    image: '9pm_elixir.webp',
    notes: {
      top: 'cardamomo, nuez moscada, elemí',
      middle: 'pimiento, cuero, lavanda',
      base: 'vainilla, pachulí, ládano, jara'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 157
  },
  {
    house: 'Hugo Boss',
    name: 'Boss Bottled Bold Citrus',
    description:
      'Una explosión vibrante para el verano, esta edición limitada irradia energía y confianza con una explosión de potentes notas cítricas. Es una expresión atrevida y vigorizante de frescura.',
    image: 'boss_bottled_bold_citrus.jpeg',
    notes: {
      top: 'limón, bergamota',
      middle: 'geranio bourbon, resina de elemí',
      base: 'vetiver, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 158
  },
  {
    house: 'Hugo Boss',
    name: 'Boss Bottled Night',
    description:
      'Una fragancia aromática destinada a ser el arma secreta de seducción. Es una composición intensa y especiada con un carácter masculino y elegante. Ideal para hombres que aman los desafíos y buscan convertirse en los conquistadores de la noche.',
    image: 'boss_bottled_night.jpg',
    notes: {
      top: 'lavanda, abedul',
      middle: 'violeta',
      base: 'notas amaderadas, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 159
  },
  {
    house: 'Givenchy',
    name: 'Gentleman Reserve Privee',
    description:
      'Una fragancia amaderada y ambarina inspirada en la suavidad y el aroma del whisky. Combina la elegancia floral del iris con la profundidad de las maderas y un toque de whisky absoluto, creando un aroma sofisticado, cálido y sensual para el caballero moderno.',
    image: 'gentleman_reserve_privee.jpg',
    notes: {
      top: 'bergamota',
      middle: 'iris, castaña',
      base: 'absoluto de whisky, ámbar, maderas'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 160
  },
  {
    house: 'Prada',
    name: "L'Homme EDT",
    description:
      'Una fragancia sofisticada y moderna de la familia olfativa Amaderada Chipre. Es conocida por su olor limpio, atalcado y elegante, que mezcla notas frescas y florales con una base amaderada cálida. Perfecta para la oficina o el uso diario.',
    image: 'prada_lhomme_edt.jpg',
    notes: {
      top: 'neroli, pimienta negra, cardamomo, semillas de zanahoria',
      middle: 'iris, violeta, geranio, yerba mate',
      base: 'ámbar, cedro, pachulí, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 95.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 190.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 161
  },
  {
    house: 'Montblanc',
    name: 'Legend Blue',
    description:
      'Una fragancia de la familia Amaderada Aromática lanzada en 2024. Es una interpretación moderna y fresca de la línea Legend, que equilibra notas limpias y aromáticas de menta y lavanda con una base amaderada y sensual de sándalo y ambroxan. Un aroma elegante y sofisticado.',
    image: 'montblanc_legend_blue.jpg',
    notes: {
      top: 'lavanda, menta',
      middle: 'cedro, sándalo',
      base: 'ambroxan, musgo'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 162
  },
  {
    house: 'Dolce & Gabbana',
    name: 'Light Blue Pour Homme (Versión 2025)',
    description:
      'Una reformulación moderna del icónico Light Blue, lanzada en 2025. Esta versión pule el original, ofreciendo una frescura cítrica más suave y elegante, descrita como un punto medio entre el EDT original y la versión Eau Intense. Mantiene la vibra mediterránea y veraniega con una base más robusta.',
    image: 'light_blue_homme_2025.webp',
    notes: {
      top: 'limón (lima ácida)',
      middle: 'romero',
      base: 'pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 163
  },
  {
    house: 'Loewe',
    name: 'Agua El',
    description:
      'Una fragancia inspirada en el brillo de la luz sobre el agua que fluye. Es fresca, natural y sin artificios, diseñada para un hombre sencillo y moderno. Destaca por su salida cítrica y acuática que evoluciona hacia un corazón frutal suave y una base amaderada reconfortante.',
    image: 'loewe_agua_el.jpg',
    notes: {
      top: 'yuzu, bergamota, pomelo, mandarina',
      middle: 'piña, manzana verde, grosellas negras',
      base: 'sándalo, cedro, almizcle, musgo de roble'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 164
  },
  {
    house: 'Montblanc',
    name: 'Starwalker',
    description:
      'Una fragancia de la familia Amaderada Especiada lanzada en 2005. Es una fragancia fresca, vigorizante y moderna, conocida por su distintiva nota de bambú. Combina frescura cítrica con un corazón amaderado y una base especiada y reconfortante. Ideal para el uso diario y para climas cálidos.',
    image: 'montblanc_starwalker.jpg',
    notes: {
      top: 'bambú, bergamota, mandarina',
      middle: 'sándalo, almizcle blanco, cedro',
      base: 'jengibre, resina de abeto, nuez moscada, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 165
  },
  {
    house: 'Giorgio Armani',
    name: 'Acqua di Gio Profondo EDT',
    description:
      'Una interpretación moderna y más fresca de la línea Profondo, lanzada como una nueva expresión marina y aromática. Captura la esencia del mar profundo con un carácter explosivo y efervescente, mezclando notas cítricas brillantes con un corazón aromático y una base mineral amaderada, evocando libertad y masculinidad moderna.',
    image: 'acqua_di_gio_profondo_edt.jpg',
    notes: {
      top: 'notas marinas, mandarina verde, lima',
      middle: 'lavanda, romero, ciprés, lentisco',
      base: 'notas minerales, cedro, pachulí, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 166
  },
  {
    house: 'Giorgio Armani',
    name: 'Acqua di Gio Eau de Parfum (Versión 2025)',
    description:
      'Una reinterpretación moderna y sostenible del clásico, presentada en una botella recargable. Combina la frescura marina icónica con una nueva faceta aromática y mineral, creando una estela potente, cristalina y duradera que evoca la inmensidad del horizonte infinito del mar.',
    image: 'adg_edp_2025.jpg',
    notes: {
      top: 'notas marinas, mandarina verde',
      middle: 'salvia, lavandín, geranio',
      base: 'pachulí, vetiver, notas minerales'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 167
  },
  {
    house: 'Hugo Boss',
    name: 'Boss Bottled Beyond',
    description:
      'Un lanzamiento de 2025 que explora una dualidad vibrante y sensual. Es una fragancia "gengibre-cuero" diseñada para inspirar admiración y éxito. La frescura picante del jengibre choca con la profundidad carnal del cuero, creando una firma olfativa audaz y moderna para el hombre que va más allá de los límites.',
    image: 'boss_bottled_beyond.jpg',
    notes: {
      top: 'jengibre fresco',
      middle: 'cuero, hoja de cedro',
      base: 'notas amaderadas, pachulí, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 168
  },
  {
    house: 'Giorgio Armani',
    name: 'Acqua di Gio Absolu',
    description:
      'Una reinterpretación audaz que celebra la unión entre el agua dulce y la madera cálida. Mantiene el ADN marino clásico pero añade una dimensión frutal y amaderada, resultando en una fragancia más sensual, profunda y versátil que el original.',
    image: 'adg_absolu.jpg',
    notes: {
      top: 'notas marinas, bergamota, pera, manzana, pomelo',
      middle: 'lavanda, romero, geranio',
      base: 'notas amaderadas, haba tonka, pachulí, ládano'
    },
    options: [
      { name: SizeOptions.ML5, price: 105.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 210.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 169
  },
  {
    house: 'Versace',
    name: 'Eros Pour Femme EDP',
    description:
      'La encarnación de la fuerza, la individualidad y la seducción femenina. Una alquimia de notas vibrantes y luminosas de limón siciliano y granada que dan paso a un corazón floral radiante, cerrando con maderas sensuales.',
    image: 'versace_eros_femme.jpg',
    notes: {
      top: 'limón siciliano, granada, bergamota de Calabria',
      middle: 'flor de azahar del limonero, jazmín sambac, peonía',
      base: 'almizcle, ambroxan, sándalo, notas amaderadas'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 170
  },
  {
    house: 'Armaf',
    name: 'Odyssey Mega',
    description:
      'Una fragancia aromática fougère que proyecta confianza y energía. A menudo comparada con YSL Y EDP, ofrece una apertura fresca y especiada de jengibre y cítricos que evoluciona hacia un corazón aromático y frutal, ideal para el uso diario y situaciones versátiles.',
    image: 'odyssey_mega.jpg',
    notes: {
      top: 'jengibre, bergamota, naranja, limón, menta',
      middle: 'piña, salvia, enebro, geranio',
      base: 'almizcle, cedro, vetiver, haba tonka'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 171
  },
  {
    house: 'Armaf',
    name: 'Odyssey Aqua Edition',
    description:
      'Una fragancia vigorizante inspirada en la frescura extrema del mar y las hierbas aromáticas. Con un perfil que recuerda a Invictus Platinum, combina notas cítricas y mentoladas con un fondo de maderas modernas, perfecta para el calor intenso o el gimnasio.',
    image: 'odyssey_aqua.jpg',
    notes: {
      top: 'naranja, pomelo, abrótano (artemisia)',
      middle: 'menta, lavanda',
      base: 'ambroxan, ciprés, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 172
  },
  {
    house: 'Armaf',
    name: 'Odyssey Ba Ha Mas',
    description:
      'Una edición vibrante y tropical que captura la esencia de las vacaciones exóticas. Su frasco colorido con motivos de plátanos anticipa un aroma jugoso y marino, dominado por notas de melón, pera y un toque salado, evocando cócteles frutales frente al mar.',
    image: 'odyssey_ba_ha_mas.jpg',
    notes: {
      top: 'melón, manzana verde, algas, pera, sal',
      middle: 'notas acuáticas, incienso, nenúfar',
      base: 'azúcar, almizcle, cedro, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 175
  },
  {
    house: 'Rasasi',
    name: 'Hawas Pink',
    description:
      'Lanzada en 2025, esta fragancia es una interpretación más juguetona y gourmand de la línea. Se aleja de la frescura frutal de la original para ofrecer un aroma dulce y adictivo, destacando por su nota distintiva de malvavisco y algodón de azúcar mezclada con flores blancas elegantes.',
    image: 'hawas_pink_2025.jpg',
    notes: {
      top: 'neroli egipcio, canela, nuez moscada',
      middle: 'flor de azahar, nardos (tuberosa), malvavisco (bombón)',
      base: 'algodón de azúcar, vainilla, haba tonka'
    },
    options: [
      { name: SizeOptions.ML5, price: 55.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 110.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 176
  },
  {
    house: 'Lattafa',
    name: 'Asad Zanzibar Limited Edition',
    description:
      'Lanzada en 2025, esta edición limitada ofrece un giro audaz sobre la temática de Zanzíbar. Se aleja del coco cremoso de la versión original para presentar un perfil más aromático y limpio, destacando por una nota distintiva de "jabón negro" y frescura marina, sobre una base cálida de maderas y haba tonka.',
    image: 'asad_zanzibar_limited.webp',
    notes: {
      top: 'notas marinas, lavanda, pimienta rosa',
      middle: 'jabón negro, cachemira, canela',
      base: 'haba tonka, ámbar, madera de cedro, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 177
  },
  {
    house: 'Guerlain',
    name: "L'Homme Ideal EDT",
    description:
      'El hombre ideal es un mito. Su perfume, una realidad. Una fragancia amaderada aromática que gira en torno a un acorde de "amaretto" increíblemente adictivo. Es elegante, inteligente y divertida, equilibrando la frescura de los cítricos con la calidez de la almendra y el cuero.',
    image: 'lhomme_ideal_edt.jpg',
    notes: {
      top: 'cítricos, romero, flor de azahar del naranjo',
      middle: 'almendra, haba tonka',
      base: 'cuero, cedro, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 178
  },
  {
    house: 'Lattafa',
    name: 'Asad Bourbon',
    description:
      'Un lanzamiento de 2025 que explora la faceta más rica y nocturna de la línea Asad. Inspirado en la calidez de un licor añejo, ofrece una apertura frutal y especiada que evoluciona hacia un corazón gourmand de cacao y davana, descansando sobre una base lujosa de vainilla bourbon y maderas.',
    image: 'asad_bourbon.webp',
    notes: {
      top: 'pimienta rosa, lavanda, ciruela Mirabel',
      middle: 'cacao, davana, nuez moscada',
      base: 'vainilla bourbon, ámbar, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 179
  },
  {
    house: 'French Avenue (Fragrance World)',
    name: 'Vulcan Feu',
    description:
      'Una fragancia vibrante y exótica que captura la esencia del fuego y la pasión tropical. Inspirada en "God of Fire", destaca por una nota de mango increíblemente realista y jugosa, equilibrada con el picor del jengibre y un fondo amaderado y ambarino. Es potente, llamativa y totalmente unisex.',
    image: 'vulcan_feu.webp',
    notes: {
      top: 'mango, jengibre, limón, frutos rojos',
      middle: 'cumarina, jazmín, cedro',
      base: 'almizcle, ámbar, madera de oud, cipriol (nagarmotha)'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 180
  },
  {
    house: 'Armaf',
    name: 'Club de Nuit Bling',
    description:
      'Una fragancia unisex audaz y radiante que encarna el lujo moderno y el glamour de Dubái. Se abre con una explosión de cítricos brillantes antes de revelar un corazón etéreo de "Prisma Floral" y "Polvo de Estrellas" (acordes luminosos y aireados), cerrando con una base sofisticada de maderas aterciopeladas y vainilla suave.',
    image: 'club_de_nuit_bling.jpg',
    notes: {
      top: 'cítricos frescos, bergamota, limón',
      middle: 'prisma floral, polvo de estrellas (acorde aireado), notas florales',
      base: 'maderas aterciopeladas (velvet woods), vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 181
  },
  {
    house: 'Lattafa',
    name: 'Eclaire Pistache',
    description:
      'Una adición soñada a la familia Eclaire, lanzada en 2025. Es una fragancia puramente gourmand que evoca un postre de alta pastelería. Se centra en una nota rica y cremosa de pistacho tostado que se funde con crema batida y cacao, descansando sobre la base lechosa y avainillada característica de la línea Eclaire.',
    image: 'eclaire_pistache.jpg',
    notes: {
      top: 'crema de pistacho, pistacho tostado',
      middle: 'crema batida (pastry cream), coco, cacao',
      base: 'vainilla, leche, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 182
  },
  {
    house: 'Lattafa',
    name: 'Asad Elixir',
    description:
      'Una evolución concentrada y poderosa del Asad original, lanzada en 2025. Diseñada para ser más profunda y rica, se abre con una tensión especiada y cítrica de azafrán y pomelo, revelando un corazón intensamente ahumado de tabaco y vainilla, descansando sobre una base oscura y resinosa de incienso y ámbar seco.',
    image: 'asad_elixir.jpg',
    notes: {
      top: 'pimienta rosa, azafrán, pomelo',
      middle: 'tabaco, madera de cedro, vainilla',
      base: 'pachulí, olíbano (incienso), cachemira, ámbar seco'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 183
  },
  {
    house: 'Lattafa',
    name: 'Yara Elixir',
    description:
      'Una interpretación más profunda y seductora de la icónica línea Yara. Se aleja de la frescura láctea del original para ofrecer una experiencia puramente gourmand y cremosa. Destaca por una nota irresistible de "s\'mores de fresa" en la salida, evolucionando hacia un corazón floral elegante y un fondo cálido de caramelo y vainilla.',
    image: 'yara_elixir.jpg',
    notes: {
      top: 'Smores de fresa, grosellas negras',
      middle: 'jazmín, flor de azahar del naranjo',
      base: 'vainilla, caramelo, ámbar, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 184
  },
  {
    house: 'Rasasi',
    name: 'Hawas Atlantis',
    description:
      'Un lanzamiento de 2025 que rompe con el ADN dulce del original para sumergirse en las profundidades del océano. Es una fragancia acuática y mineral muy potente, descrita a menudo con un inicio "vegetal" y salado (notas de algas o pimiento verde) que se asienta en un fondo marino, limpio y almizclado. Audaz y polarizante.',
    image: 'hawas_atlantis.jpg',
    notes: {
      top: 'manzana, limón, bergamota, canela',
      middle: 'notas acuosas, ciruela, cardamomo, flor de azahar',
      base: 'madera a la deriva, ámbar gris, almizcle, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 50.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 100.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 185
  },
  {
    house: 'Rasasi',
    name: 'Hawas Malibu',
    description:
      'Un escape exótico en una botella. Esta fragancia captura la energía vibrante de la costa del Pacífico con una apertura explosiva de frutas tropicales y cítricos. Es una composición luminosa y juguetona que evoca días de sol y cócteles, equilibrando la dulzura de la piña con un fondo de maderas suaves y almizcle. Ideal para el calor extremo.',
    image: 'hawas_malibu.jpg',
    notes: {
      top: 'piña, naranja, pomelo (toronja)',
      middle: 'raíz de lirio (orris), lavanda, ámbar',
      base: 'haba tonka, cachemira (cashmeran), almizcle, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 186
  },
  {
    house: 'Rasasi',
    name: 'Hawas Diva',
    description:
      'Lanzada en 2025, esta fragancia rinde homenaje a la mujer que lidera con elegancia y misterio. Es una composición Oriental Floral que equilibra la acidez jugosa del ruibarbo y el lichi con un corazón ahumado de incienso y rosa, descansando sobre una base cálida y sensual de vainilla y ámbar gris. Audaz, moderna y sofisticada.',
    image: 'hawas_diva.webp',
    notes: {
      top: 'frutos rojos, ruibarbo, lichi',
      middle: 'rosa, incienso, cedro',
      base: 'vainilla, ámbar gris, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 187
  },
  {
    house: 'Rayhaan',
    name: 'Jungle Vibe',
    description:
      'Una fragancia fresca, verde y vibrante que captura la esencia de un bosque soleado. Se abre con una ráfaga limpia de cítricos y notas verdes, revelando un corazón suave de higo y hojas de violeta, para asentarse en una base reconfortante y amaderada de sándalo y almizcle blanco. Perfecta para el día a día y climas cálidos.',
    image: 'rayhaan_jungle_vibe.jpg',
    notes: {
      top: 'bergamota, toronja (pomelo), higo',
      middle: 'notas verdes, hoja de violeta, notas acuáticas',
      base: 'sándalo, almizcle blanco, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 188
  },
  {
    house: 'Lattafa Pride',
    name: 'Nebras Elixir',
    description:
      'Una interpretación más profunda y embriagadora del éxito gourmand original. Este elixir intensifica la adictiva mezcla de vainilla y cacao, añadiendo una capa rica de maderas cálidas, caramelo oscuro y ámbar para crear una estela nocturna, densa y sumamente seductora.',
    image: 'nebras_elixir.jpg',
    notes: {
      top: 'bayas rojas, mandarina, azafrán',
      middle: 'cacao puro, vainilla, rosa',
      base: 'haba tonka, ámbar, maderas oscuras, azúcar'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 189
  },
  {
    house: 'Cristiano Ronaldo',
    name: 'Legacy',
    description:
      'Una fragancia amaderada aromática clásica y carismática. Se abre con una refrescante mezcla de lavanda y manzana verde especiada con canela, dando paso a un corazón aromático y floral de cedro, romero y salvia, para finalmente reposar sobre una base masculina y terrosa de pachulí y maderas rubias.',
    image: 'cristiano_ronaldo_legacy.jpg',
    notes: {
      top: 'bergamota, canela, manzana verde, lavanda',
      middle: 'raíz de lirio (orris), cedro, peonía, violeta, romero, salvia',
      base: 'pachulí, ámbar gris, vetiver, maderas rubias'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 190
  },
  {
    house: 'Rasasi',
    name: 'Hawas Kobra',
    description:
      'Lanzada en 2025, esta fragancia ha ganado una popularidad masiva por ser una potente inspiración de Louis Vuitton Imagination. Ofrece un perfil increíblemente limpio, jabonoso y cítrico. Destaca por una salida chispeante de jengibre y cítricos que da paso a un corazón aromático dominado por el té verde y un toque de canela, asentándose en una base magnética y duradera de almizcle y ámbar.',
    image: 'hawas_kobra.jpg',
    notes: {
      top: 'jengibre, bergamota, naranja tangerina',
      middle: 'canela, neroli, té verde',
      base: 'almizcle, notas amaderadas, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 191
  },
  {
    house: 'Rasasi',
    name: 'Hawas Tropical',
    description:
      'Un vibrante lanzamiento de 2025 que te transporta a un paraíso exótico. Es un verdadero cóctel frutal potente y dulce, que destaca por una explosión de mango jugoso y maracuyá en la salida, equilibrado con un corazón floral suave y apoyado sobre una base almizclada y avainillada de enorme rendimiento. Ideal para quienes buscan destacar en climas cálidos o fiestas de verano.',
    image: 'hawas_tropical.jpg',
    notes: {
      top: 'mango, maracuyá (fruta de la pasión), naranja dulce',
      middle: 'jazmín sambac, ylang-ylang, notas acuosas',
      base: 'almizcle blanco, vainilla de Madagascar, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 192
  },
  {
    house: 'Michael Malul',
    name: 'Ktoret San Lucas',
    description:
      'Una fragancia amaderada especiada que encarna la sofisticación relajada. Se abre con la frescura picante del cardamomo y la bergamota, evolucionando hacia un corazón floral y empolvado de violeta e iris. Finalmente, se asienta en una base lujosa y terrosa de sándalo australiano, cuero y ámbar.',
    image: 'ktoret_san_lucas.webp',
    notes: {
      top: 'cardamomo, bergamota, pimienta rosa',
      middle: 'hojas de violeta, iris, geranio',
      base: 'sándalo, cuero, ámbar, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 193
  },
  {
    house: 'Michael Malul',
    name: 'Ktoret Sparkle',
    description:
      'Una fragancia radiante, alegre y magnética que captura la esencia de la luz y la vitalidad. Se abre con una explosión efervescente de mandarina y pimienta rosa, suavizada por la delicadeza del nenúfar. En su corazón, un bouquet femenino de flores blancas y rosas se asienta sobre una base elegante de cedro y pachulí.',
    image: 'ktoret_sparkle.webp',
    notes: {
      top: 'mandarina, nenúfar (lirio de agua), pimienta rosa',
      middle: 'flor de azahar del naranjo (neroli marroquí), jazmín, rosa damascena',
      base: 'madera de cedro, almizcle, pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 194
  },
  {
    house: 'Rasasi',
    name: 'Hawas Verde',
    description:
      'Un lanzamiento de 2025 que da un giro espectacular hacia la frescura aromática. Se aleja del perfil dulce tradicional de la línea para ofrecer una explosión cítrica y mentolada sumamente vigorizante, con un estilo que recuerda a Xerjoff Torino21. Es una composición verde, limpia y energizante, ideal para destacar durante el calor intenso.',
    image: 'hawas_verde.webp',
    notes: {
      top: 'lima (limón verde), menta, limón',
      middle: 'romero, manzana verde',
      base: 'pachulí, ámbar, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 195
  },
  {
    house: 'Armaf',
    name: 'Odyssey Toffee Coffee',
    description:
      'Una deliciosa y adictiva adición gourmand a la línea Odyssey. Captura la reconfortante esencia de una cafetería de lujo, fusionando el aroma intenso de los granos de café recién tostados con la dulzura mantecosa y rica del toffee. Es una fragancia cálida, cremosa y envolvente, ideal para destacar en climas fríos o noches especiales.',
    image: 'odyssey_toffee_coffee.webp',
    notes: {
      top: 'granos de café tostado, almendra',
      middle: 'toffee (caramelo de mantequilla), cacao, leche caliente',
      base: 'vainilla, haba tonka, almizcle cálido'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 196
  },
  {
    house: 'Armaf',
    name: 'Odyssey Artisto',
    description:
      'Una fragancia tropical, dulce y seductora que destaca en cualquier colección. Conocida por su vibrante frasco rojo, se abre con un toque aromático y de frutos secos que da paso a un corazón sumamente cremoso de coco, canela y frutas exóticas. Descansa sobre un fondo cálido de vainilla y ámbar. Ideal para quienes disfrutan el estilo de Le Beau pero buscan algo con un giro único.',
    image: 'odyssey_artisto.webp',
    notes: {
      top: 'bergamota, frutos secos, salvia',
      middle: 'coco, frutas tropicales, canela',
      base: 'vainilla, ámbar, haba tonka'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 197
  },
  {
    house: 'Dolce & Gabbana',
    name: 'Light Blue Capri In Love (Mujer)',
    description:
      'Un lanzamiento de 2025 que evoca la serenidad, la delicadeza y el romance de la isla de Capri. Esta fragancia floral afrutada se abre con la elegancia del té de jazmín, dando paso a la frescura crujiente de la manzana verde, y se asienta sobre un fondo ligeramente especiado y sofisticado gracias a la longoza.',
    image: 'light_blue_capri_in_love_mujer.jpg',
    notes: {
      top: 'té de jazmín',
      middle: 'manzana verde',
      base: 'longoza (notas especiadas)'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Feminine,
    status: undefined,
    id: 198
  },
  {
    house: 'Dolce & Gabbana',
    name: 'Light Blue Capri In Love Pour Homme',
    description:
      'La interpretación masculina de 2025 para la línea Capri In Love. Es un giro atrevido y distinto a los clásicos cítricos de Light Blue, ofreciendo un perfil amaderado y aromático. Destaca por una apertura picante de pimienta negra, un corazón dulce y verde de higo, sobre un fondo cálido, masculino y terroso de pachulí.',
    image: 'light_blue_capri_in_love_hombre.jpg',
    notes: {
      top: 'pimienta negra',
      middle: 'higo',
      base: 'pachulí'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 199
  },
  {
    house: 'Paco Rabanne',
    name: '1 Million Lucky',
    description:
      'Una fragancia vibrante y cautivadora que invita a aprovechar el momento. Es una versión más frutal y gourmand del clásico 1 Million, destacando por una apertura jugosa de ciruela que da paso a un corazón adictivo de avellana, miel y cedro. Descansa sobre una base cálida y amaderada, resultando en un aroma juguetón, dulce y muy atractivo.',
    image: 'one_million_lucky.jpg',
    notes: {
      top: 'ciruela, notas ozónicas, pomelo, bergamota',
      middle: 'avellana, miel, cedro, madera de cachemira, jazmín, flor de azahar del naranjo',
      base: 'amberwood, pachulí, musgo de roble, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 100.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 200.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 200
  },
  {
    house: 'Paco Rabanne',
    name: '1 Million Parfum',
    description:
      'Una interpretación audaz, opulenta y soleada del icónico 1 Million. Esta versión Parfum introduce un contraste intrigante entre la salinidad del nardo y la calidez del cuero solar. Es una fragancia sumamente potente, floral y dulce, con toques de coco y pino, diseñada para no pasar desapercibida.',
    image: 'one_million_parfum.jpg',
    notes: {
      top: 'toronja (pomelo), notas saladas, pino',
      middle: 'nardos, aceite de monoi, notas solares',
      base: 'cuero, ámbar gris, ládano'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 201
  },
  {
    house: 'Chanel',
    name: 'Allure Homme Sport Superleggera',
    description:
      'Inspirada en el mundo del automovilismo y el concepto de ligereza extrema, esta fragancia de 2024 es una evolución más dinámica y chispeante del clásico Allure Homme Sport. Se abre con una explosión cítrica y luminosa de pomelo y mandarina, evolucionando hacia un corazón elegante de cedro, para finalmente asentarse sobre un fondo seductor de almizcle blanco, sándalo y pachulí.',
    image: 'allure_homme_sport_superleggera.webp',
    notes: {
      top: 'cítricos, mandarina, pomelo (toronja)',
      middle: 'notas amaderadas, madera de cedro',
      base: 'almizcle blanco, ámbar, pachulí, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 105, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 210, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 202
  },
  {
    house: 'Guerlain',
    name: "L'Homme Idéal Cologne Forte",
    description:
      'Una reinterpretación magistral lanzada en 2025 que juega con el contraste entre el frío intenso y el calor especiado. Se abre con un estallido vigorizante de pomelo y cáscara de limón, revelando el icónico corazón de almendra de la línea, esta vez matizado con canela. Descansa sobre una base profunda de incienso y vetiver que le aporta un rendimiento y elegancia excepcionales.',
    image: 'lhomme_ideal_cologne_forte.jpg',
    notes: {
      top: 'pomelo, cáscara de limón, bergamota',
      middle: 'almendra, canela',
      base: 'vainillina, vetiver, incienso'
    },
    options: [
      { name: SizeOptions.ML5, price: 85, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 170, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 203
  },
  {
    house: 'Givenchy',
    name: 'Gentleman Society Sport',
    description:
      'Una iteración dinámica y energizante de la elegante línea Gentleman Society. Esta versión "Sport" toma el distintivo ADN amaderado y floral del original y lo inyecta con una frescura luminosa. Se abre con una combinación vigorizante de cítricos y menta fría, dando paso a un corazón aromático donde brilla la emblemática nota de narciso, para finalmente descansar sobre una base limpia y estructurada de vetiver y maderas claras.',
    image: 'givenchy_society_sport.jpg',
    notes: {
      top: 'bergamota, menta, cardamomo',
      middle: 'narciso, salvia, geranio',
      base: 'vetiver de Haití, madera de cedro, sándalo'
    },
    options: [
      { name: SizeOptions.ML5, price: 85.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 170.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 204
  },
  {
    house: 'Maison Alhambra',
    name: 'Jean Lowe Summer Vibes',
    description:
      'Una fragancia vibrante y refrescante que evoca los soleados días de verano. Pertenece a la prestigiosa línea Jean Lowe y se caracteriza por una salida cítrica y luminosa que se funde con un corazón floral suave, descansando sobre una base limpia y almizclada. Perfecta para aportar frescura y vitalidad en climas cálidos.',
    image: 'jean_lowe_summer_vibes.jpg',
    notes: {
      top: 'cítricos, bergamota, limón',
      middle: 'notas florales, jazmín, acordes acuáticos',
      base: 'almizcle, maderas claras, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 205
  },
  {
    house: 'Dumont',
    name: 'Nitro Elixir',
    description:
      'Una fragancia intensa y seductora, diseñada para dejar una impresión duradera. Nitro Elixir combina la calidez de las especias con la profundidad de las maderas oscuras y la riqueza del ámbar. Su salida especiada da paso a un corazón balsámico y resinoso, culminando en un fondo sumamente denso y envolvente.',
    image: 'nitro_elixir.jpg',
    notes: {
      top: 'pimienta negra, especias cálidas, bergamota',
      middle: 'resinas, notas amaderadas, pachulí',
      base: 'ámbar, haba tonka, vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 206
  },
  {
    house: 'Dumont',
    name: 'Nitro Gold',
    description:
      'Nitro Gold es una declaración de lujo y opulencia. Esta fragancia destaca por su perfil dulce, frutal y ligeramente especiado, que aporta una sensación de sofisticación moderna. Se abre con notas frutales chispeantes, evolucionando hacia un corazón aromático y floral, para asentarse en una base cremosa y amaderada.',
    image: 'nitro_gold.jpg',
    notes: {
      top: 'notas frutales, manzana, cardamomo',
      middle: 'lavanda, geranio, nuez moscada',
      base: 'madera de cedro, vainilla, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 207
  },
  {
    house: 'Lattafa',
    name: 'Angham',
    description:
      'Una composición elegante y cautivadora que fusiona la tradición oriental con un toque contemporáneo. Angham se caracteriza por su rica mezcla de notas florales y especiadas, ofreciendo un aroma cálido y envolvente. Ideal para ocasiones especiales o para quienes buscan una fragancia con carácter y profundidad.',
    image: 'angham.jpg',
    notes: {
      top: 'azafrán, rosa, cítricos',
      middle: 'maderas preciosas, pachulí, jazmín',
      base: 'oud (madera de agar), ámbar, almizcle'
    },
    options: [
      { name: SizeOptions.ML5, price: 65.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 130.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 208
  },
  {
    house: 'Dolce & Gabbana',
    name: 'The One Parfum',
    description:
      'La versión más concentrada y lujosa del icónico The One. Este Parfum intensifica la clásica combinación de ámbar y especias, llevándola a un nivel superior de sofisticación. Con una apertura vibrante de albahaca y cardamomo, revela un corazón profundo y balsámico, descansando sobre una base magnética y duradera de maderas nobles y cuero.',
    image: 'the_one_parfum.jpg',
    notes: {
      top: 'albahaca grand vert, cardamomo, pomelo',
      middle: 'esclarea, flor de azahar del naranjo, cilantro',
      base: 'ámbar intenso, sándalo, notas de tabaco'
    },
    options: [
      { name: SizeOptions.ML5, price: 90.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 180.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 209
  },
  {
    house: 'Bharara',
    name: 'Rome Melancholia',
    description:
      'Una fragancia elegante, moderna y seductora. Combina acordes aromáticos frescos con un fondo cálido y amaderado. Destaca por una apertura vibrante de cardamomo que se suaviza en un exótico corazón de coco, dejando una estela de amberwood sumamente adictiva y duradera.',
    image: 'rome_melancholia.webp',
    notes: {
      top: 'cardamomo',
      middle: 'coco',
      base: 'amberwood'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 210
  },
  {
    house: 'Carolina Herrera',
    name: '212 VIP Black Elixir',
    description:
      'Una versión que oscurece y endulza el ADN fiestero de la línea VIP. Es una fragancia oriental cálida, dulzona e íntima. La lavanda de la salida da paso rápidamente a una nota protagonista de madera de regaliz negro, para asentarse en una potente y sensual base de vainilla.',
    image: '212_vip_elixir.webp',
    notes: {
      top: 'lavanda',
      middle: 'regaliz negro',
      base: 'vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 211
  },
  {
    house: 'Rasasi',
    name: 'Hawas Highness',
    description:
      'Un lanzamiento de 2026 que apuesta al jengibre como protagonista absoluto. Se abre con una salida cítrica y especiada que se mantiene vibrante durante toda la evolución, acompañada de una capa floral sutil (jazmín, rosa y violeta) y asentada sobre una base amaderada de cedro, pachulí y vetiver con la calidez del ámbar. Conserva el inconfundible ADN almizclado y limpio de la línea Hawas, con un dulzor sutil tipo vainilla. Es frecuentemente comparada con Sospiro Vibrato.',
    image: 'hawas_highness.jpg',
    notes: {
      top: 'jengibre, cítricos, notas especiadas',
      middle: 'jazmín, rosa, violeta',
      base: 'cedro, pachulí, vetiver, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 212
  },
  {
    house: 'Rasasi',
    name: 'Hawas Chrome',
    description:
      'Un lanzamiento de 2026 de la línea Hawas con un perfil tropical-ambarino, dulce y luminoso. Se abre con una mezcla jugosa de frutas amarillas, naranja dulce y durazno, que da paso a un corazón acuoso y frutal dominado por el mango y la maracuyá. Descansa sobre una base cálida y reconfortante de almizcle, ámbar y vainilla. Una fragancia versátil y envolvente, ideal para climas cálidos y uso diario.',
    image: 'hawas_chrome.jpg',
    notes: {
      top: 'frutas amarillas, naranja dulce, durazno (melocotón)',
      middle: 'notas acuosas, mango, maracuyá (fruta de la pasión), notas frutales',
      base: 'almizcle, ámbar, vainilla'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 213
  },
  {
    house: 'Armaf',
    name: 'Odyssey Nexus',
    description:
      'Un lanzamiento de 2026 que captura la aclamada esencia del descontinuado Acqua di Giò Profumo. Se abre con una frescura marina vibrante combinada con bergamota y mandarina, evolucionando hacia un corazón aromático y especiado donde destacan el romero, el jengibre y la salvia. Su secado es elegante, oscuro y magnético, protagonizado por el incienso ahumado, maderas nobles y un pachulí terroso. Una fragancia fresca, sofisticada y sumamente versátil.',
    image: 'odyssey_nexus.jpg',
    notes: {
      top: 'notas marinas, bergamota, mandarina',
      middle: 'romero, jengibre, salvia, geranio',
      base: 'incienso de olíbano, pachulí, notas amaderadas, notas balsámicas'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.SoldOut },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.SoldOut }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 214
  },
  {
    house: 'Versace',
    name: 'Man Eau Fraîche Extrême',
    description:
      'La reinterpretación intensa del clásico Man Eau Fraîche, lanzada en 2025. Se abre con un estallido luminoso de limón y flor de azahar especiado con pimienta rosa, dando paso a un corazón aromático de lavanda, salvia esclarea y geranio bourbon. Su secado es limpio, moderno y magnético, construido sobre ambroxan, almizcle y cedro de Virginia. Una fragancia fresca pero con cuerpo, ideal para el calor y el uso diario.',
    image: 'versace_eau_fraiche_extreme.jpg',
    notes: {
      top: 'flor de azahar, limón, pimienta rosa',
      middle: 'lavanda, salvia esclarea, geranio bourbon',
      base: 'ambroxan, almizcle, cedro de Virginia'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 215
  },
  {
    house: 'Montblanc',
    name: 'Individuel',
    description:
      'Un clásico moderno de 2003 que combina la frescura aromática con un fondo goloso y amaderado. Se abre con una mezcla compleja de lavanda, piña, menta y especias, evolucionando hacia un corazón floral de violeta y jazmín. Su base es inconfundible: frambuesa, chocolate negro y vainilla sobre sándalo, ámbar y pachulí. Una fragancia cálida, limpia y muy versátil, con excelente rendimiento.',
    image: 'montblanc_individuel.png',
    notes: {
      top: 'lavanda, canela, piña, bayas de enebro, menta, bergamota, romero, cardamomo, cilantro',
      middle: 'flor de azahar, violeta, geranio, jazmín',
      base: 'frambuesa, vainilla, sándalo, chocolate negro, almizcle, ámbar, pachulí, vetiver, musgo de roble'
    },
    options: [
      { name: SizeOptions.ML5, price: 60.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 120.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 216
  },
  {
    house: 'Rasasi',
    name: 'Hawas Private Luceo',
    description:
      'Un lanzamiento de 2026 dentro de la línea Hawas Private, junto a Private Dulce y Private Terra. Pertenece a la familia fresca cítrica: se abre con bergamota, jengibre y limón, evoluciona hacia un corazón de cardamomo, magnolia y nuez moscada, y descansa sobre una base de ámbar, cedro, pachulí y vetiver. Una fragancia unisex, luminosa y limpia, con longevidad por encima del promedio.',
    image: 'hawas_private_luceo.jpg',
    notes: {
      top: 'bergamota, jengibre, limón',
      middle: 'cardamomo, magnolia, nuez moscada',
      base: 'ámbar, cedro, pachulí, vetiver'
    },
    options: [
      { name: SizeOptions.ML5, price: 80.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 160.0, status: ItemStatus.Available }
    ],
    gender: Gender.Unisex,
    status: undefined,
    id: 217
  },
  {
    house: 'Rasasi',
    name: 'Hawas Thunder',
    description:
      'Un lanzamiento de 2026 de la línea Hawas con un perfil amaderado, especiado y fresco. Se abre con una explosión vibrante de manzana crujiente, bergamota chispeante y mandarina jugosa, realzada por un toque picante de jengibre y cedro. Su corazón combina flor de azahar, peonía, mate aromático y pachulí terroso, asentándose sobre una base cálida y duradera de ámbar gris, almizcle, haba tonka y vainilla.',
    image: 'hawas_thunder.jpg',
    notes: {
      top: 'manzana, bergamota, jengibre, mandarina, madera de cedro',
      middle: 'flor de azahar del naranjo, peonía, mate, pachulí',
      base: 'almizcle, haba tonka, vainilla, ámbar gris, madera de cedro'
    },
    options: [
      { name: SizeOptions.ML5, price: 75.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 150.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 218
  },
  {
    house: 'Giorgio Armani',
    name: 'Acqua di Gio EDT',
    description:
      'El clásico atemporal de 1996 creado por Alberto Morillas. Una fragancia masculina aromática acuática que captura la frescura del mar Mediterráneo: se abre con una explosión cítrica vibrante de lima, limón, bergamota y mandarina, evoluciona hacia un corazón marino y floral con romero y calone, y descansa sobre una base limpia y amaderada de almizcle blanco, cedro, musgo de roble y pachulí. Versátil, fresca e ideal para el día a día y climas cálidos.',
    image: 'acqua_di_gio_edt.jpg',
    notes: {
      top: 'lima, limón, bergamota, jazmín, naranja, mandarina, neroli',
      middle: 'notas marinas, calone, romero, durazno, fresia, jacinto, violeta, cilantro, rosa',
      base: 'almizcle blanco, cedro, musgo de roble, pachulí, ámbar'
    },
    options: [
      { name: SizeOptions.ML5, price: 70.0, status: ItemStatus.Available },
      { name: SizeOptions.ML10, price: 140.0, status: ItemStatus.Available }
    ],
    gender: Gender.Masculine,
    status: undefined,
    id: 219
  }
];

export const items_catalogue = [...items_catalogue_general].sort((a, b) => {
  // Primero, comparar por la propiedad 'house'
  if (a.house < b.house) return -1;
  if (a.house > b.house) return 1;

  // Si 'house' es igual, comparar por la propiedad 'name'
  if (a.name < b.name) return -1;
  if (a.name > b.name) return 1;

  // Si ambos son iguales, devolver 0
  return 0;
});
