export interface Property {
    _id: string
    title: string
    slug: { current: string }
    operationType: 'venta' | 'alquiler'
    price: number
    bedrooms: number
    bathrooms: number
    parking: number
    area: number
    sector: string
    mainImage: any
    gallery: string[]
    description: any[]
}

const u = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`

export const mockProperties: Property[] = [
    {
        _id: 'prop-1',
        title: 'Espectacular Villa Moderna en la Montaña',
        slug: { current: 'villa-moderna-montana' },
        operationType: 'venta',
        price: 1250000,
        bedrooms: 5,
        bathrooms: 4,
        parking: 3,
        area: 450,
        sector: 'La Florida',
        mainImage: {
            _type: 'image',
            asset: {
                _ref: 'image-mock-1',
                url: u('photo-1600596542815-ffad4c1539a9'),
            },
        },
        gallery: [
            u('photo-1600596542815-ffad4c1539a9'),
            u('photo-1555041469-a586c61ea9bc'),
            u('photo-1556909114-f6e7ad7d3136'),
            u('photo-1505693314120-0d443867891c'),
            u('photo-1571003123894-1f0594d2b5d9'),
        ],
        description: [
            {
                _key: 'block-1',
                _type: 'block',
                children: [{ _key: 'span-1', _type: 'span', text: 'Impresionante villa de lujo con vistas panorámicas a la montaña y acabados de primera calidad en cada rincón.' }],
                markDefs: [],
                style: 'normal',
            },
        ],
    },
    {
        _id: 'prop-2',
        title: 'Penthouse de Lujo en el Centro Financiero',
        slug: { current: 'penthouse-centro-financiero' },
        operationType: 'alquiler',
        price: 4500,
        bedrooms: 3,
        bathrooms: 3,
        parking: 2,
        area: 220,
        sector: 'Centro',
        mainImage: {
            _type: 'image',
            asset: {
                _ref: 'image-mock-2',
                url: u('photo-1512917774080-9991f1c4c750'),
            },
        },
        gallery: [
            u('photo-1512917774080-9991f1c4c750'),
            u('photo-1502005229762-cf1b2da7c5d6'),
            u('photo-1556909114-f6e7ad7d3136'),
            u('photo-1540518614846-7eded433c457'),
        ],
        description: [
            {
                _key: 'block-1',
                _type: 'block',
                children: [{ _key: 'span-1', _type: 'span', text: 'Penthouse exclusivo con acceso privado, terraza panorámica y acabados importados de primera línea.' }],
                markDefs: [],
                style: 'normal',
            },
        ],
    },
    {
        _id: 'prop-3',
        title: 'Casa Familiar con Amplio Jardín',
        slug: { current: 'casa-familiar-jardin' },
        operationType: 'venta',
        price: 680000,
        bedrooms: 4,
        bathrooms: 3,
        parking: 2,
        area: 310,
        sector: 'Pueblo Nuevo',
        mainImage: {
            _type: 'image',
            asset: {
                _ref: 'image-mock-3',
                url: u('photo-1600047509807-ba8f99d2cdde'),
            },
        },
        gallery: [
            u('photo-1600047509807-ba8f99d2cdde'),
            u('photo-1416879595882-3373a0480b5b'),
            u('photo-1555041469-a586c61ea9bc'),
            u('photo-1556909114-f6e7ad7d3136'),
        ],
        description: [
            {
                _key: 'block-1',
                _type: 'block',
                children: [{ _key: 'span-1', _type: 'span', text: 'Hermosa casa ideal para familias, con jardín amplio y ubicada en una de las zonas más seguras y tranquilas de la ciudad.' }],
                markDefs: [],
                style: 'normal',
            },
        ],
    },
    {
        _id: 'prop-4',
        title: 'Apartamento Minimalista Estudio',
        slug: { current: 'apartamento-minimalista' },
        operationType: 'alquiler',
        price: 1200,
        bedrooms: 1,
        bathrooms: 1,
        parking: 1,
        area: 65,
        sector: 'Barrio Obrero',
        mainImage: {
            _type: 'image',
            asset: {
                _ref: 'image-mock-4',
                url: u('photo-1522708323590-d24dbb6b0267'),
            },
        },
        gallery: [
            u('photo-1522708323590-d24dbb6b0267'),
            u('photo-1502005229762-cf1b2da7c5d6'),
            u('photo-1540518614846-7eded433c457'),
        ],
        description: [
            {
                _key: 'block-1',
                _type: 'block',
                children: [{ _key: 'span-1', _type: 'span', text: 'Espacio optimizado con diseño moderno minimalista, ideal para ejecutivos o profesionales independientes.' }],
                markDefs: [],
                style: 'normal',
            },
        ],
    },
    {
        _id: 'prop-5',
        title: 'Mansión Exclusiva frente al Mar',
        slug: { current: 'mansion-frente-al-mar' },
        operationType: 'venta',
        price: 3500000,
        bedrooms: 6,
        bathrooms: 7,
        parking: 4,
        area: 850,
        sector: 'Pirineos',
        mainImage: {
            _type: 'image',
            asset: {
                _ref: 'image-mock-5',
                url: u('photo-1613977257363-707ba9348227'),
            },
        },
        gallery: [
            u('photo-1613977257363-707ba9348227'),
            u('photo-1571003123894-1f0594d2b5d9'),
            u('photo-1555041469-a586c61ea9bc'),
            u('photo-1505693314120-0d443867891c'),
            u('photo-1416879595882-3373a0480b5b'),
        ],
        description: [
            {
                _key: 'block-1',
                _type: 'block',
                children: [{ _key: 'span-1', _type: 'span', text: 'Vive el sueño en esta propiedad inigualable frente al océano, con piscina infinita, muelle privado y seguridad 24/7.' }],
                markDefs: [],
                style: 'normal',
            },
        ],
    },
    {
        _id: 'prop-6',
        title: 'Loft Industrial Remodelado',
        slug: { current: 'loft-industrial' },
        operationType: 'venta',
        price: 450000,
        bedrooms: 2,
        bathrooms: 2,
        parking: 1,
        area: 140,
        sector: 'La Concordia',
        mainImage: {
            _type: 'image',
            asset: {
                _ref: 'image-mock-6',
                url: u('photo-1560448204-e02f11c3d0e2'),
            },
        },
        gallery: [
            u('photo-1560448204-e02f11c3d0e2'),
            u('photo-1524758631624-e2822e304c36'),
            u('photo-1502005229762-cf1b2da7c5d6'),
        ],
        description: [
            {
                _key: 'block-1',
                _type: 'block',
                children: [{ _key: 'span-1', _type: 'span', text: 'Concepto abierto con techos de doble altura, vigas de acero expuestas y acabados industriales de lujo en el corazón de la ciudad.' }],
                markDefs: [],
                style: 'normal',
            },
        ],
    },
]
