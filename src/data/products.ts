export const GOALS = { strength: 'Strength', conditioning: 'Conditioning', boxing: 'Boxing', mobility: 'Mobility' } as const
export type Goal = keyof typeof GOALS

export const MUSCLES = {
  shoulders: 'Shoulders', chest: 'Chest', back: 'Back', arms: 'Arms', core: 'Core', legs: 'Legs',
} as const
export type Muscle = keyof typeof MUSCLES

export interface Variant {
  id: string
  label: string
  price: number
  /** What the courier carries, in kilograms. */
  kg: number
  stock: number
  photos?: string[]
}

export interface Product {
  slug: string
  /** The Bangla word it is named after, and what that word means. */
  name: string
  means: string
  what: string
  goals: Goal[]
  muscles: Muscle[]
  summary: string
  points: string[]
  specs: [label: string, value: string][]
  photos: string[]
  /** What the options are called: "Weight", "Colour", "Length". */
  option: string
  variants: Variant[]
  /** Floor needed while training, in centimetres. Missing for things that live on a hook. */
  floor?: [width: number, depth: number]
}

const v = (label: string, price: number, kg: number, stock: number, photos?: string[]): Variant => ({
  id: label.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/-$/, ''), label, price, kg, stock, ...(photos && { photos }),
})

export const products: Product[] = [
  {
    slug: 'pathor-hex-dumbbells', name: 'Pathor', means: 'Stone', what: 'Hex dumbbells, pair',
    goals: ['strength'], muscles: ['arms', 'shoulders', 'chest', 'back', 'legs'],
    summary: 'Rubber-coated heads with six flat sides, so they stay where you put them down.',
    points: ['Quiet on tiles', 'Flat sides double as push-up handles', 'Sold as a pair'],
    specs: [['Head', 'Cast iron in rubber'], ['Handle', 'Knurled steel, 28 mm'], ['Length', '19 to 31 cm by weight']],
    photos: ['pathor-1', 'pathor-2', 'pathor-3'], option: 'Weight of each', floor: [150, 120],
    variants: [v('5 kg', 2900, 10, 14), v('7.5 kg', 4200, 15, 9), v('10 kg', 5500, 20, 11), v('15 kg', 8100, 30, 4), v('20 kg', 10600, 40, 0)],
  },
  {
    slug: 'taak-dumbbell-set', name: 'Taak', means: 'Shelf', what: 'Seven pairs of dumbbells',
    goals: ['strength'], muscles: ['arms', 'shoulders', 'chest', 'back', 'legs'],
    summary: 'A full row from 5 to 25 lb. Buy once and move up a pair at a time.',
    points: ['Marked in pounds: 5, 8, 10, 12, 15, 20 and 25', 'Contoured steel handles', 'Lines up along one wall'],
    specs: [['Head', 'Cast iron in rubber'], ['Total weight', '86 kg'], ['Wall length', '150 cm in one row']],
    photos: ['taak-1', 'taak-2'], option: 'Set', floor: [180, 150],
    variants: [v('5 to 25 lb', 24500, 86, 3)],
  },
  {
    slug: 'pyach-spinlock-dumbbell', name: 'Pyach', means: 'Screw thread', what: 'Adjustable dumbbell',
    goals: ['strength'], muscles: ['arms', 'shoulders', 'chest', 'back'],
    summary: 'One threaded handle, a stack of small plates and two star nuts. Changes weight in a minute.',
    points: ['Steps of 2.5 kg', 'Spare star nut included', 'Fits under a bed'],
    specs: [['Handle', 'Chromed steel, 35 cm'], ['Plates', 'Enamelled cast iron'], ['Hole', '26 mm']],
    photos: ['pyach-1', 'pyach-2'], option: 'Plates', floor: [150, 120],
    variants: [v('10 kg set', 2600, 10, 12), v('20 kg set', 4400, 20, 7)],
  },
  {
    slug: 'shobuj-light-dumbbells', name: 'Shobuj', means: 'Green', what: 'Light dumbbells, pair',
    goals: ['conditioning', 'mobility'], muscles: ['shoulders', 'arms'],
    summary: 'Small weights for walking, shoulder work and the first weeks back after a break.',
    points: ['Soft coating that does not slip', 'Small enough for a handbag', 'Sold as a pair'],
    specs: [['Coating', 'Neoprene'], ['Core', 'Cast iron'], ['Length', '14 to 18 cm by weight']],
    photos: ['shobuj-1'], option: 'Weight of each',
    variants: [v('1 kg', 650, 2, 22), v('2 kg', 1150, 4, 18), v('3 kg', 1650, 6, 10)],
  },
  {
    slug: 'hati-studio-dumbbells', name: 'Hati', means: 'Elephant', what: 'Heavy round dumbbells, pair',
    goals: ['strength'], muscles: ['chest', 'back', 'shoulders', 'legs'],
    summary: 'For presses and rows, once the hex pair starts to feel easy.',
    points: ['Welded handle that cannot come loose', 'Balanced for pressing', 'Delivered by two people'],
    specs: [['Head', 'Steel in urethane'], ['Handle', 'Knurled steel, 32 mm'], ['Marking', 'Pounds on the head, kilograms on the box']],
    photos: ['hati-1', 'hati-2', 'hati-3'], option: 'Weight of each', floor: [160, 140],
    variants: [v('22.5 kg', 17800, 45, 3), v('27.5 kg', 21500, 55, 2), v('35 kg', 27200, 70, 1)],
  },
  {
    slug: 'dheu-curl-bar', name: 'Dheu', means: 'Wave', what: 'Curl bar with plates',
    goals: ['strength'], muscles: ['arms', 'shoulders', 'back'],
    summary: 'The bends in the bar turn your wrists to a comfortable angle.',
    points: ['Curls, rows and overhead work', 'Spring collars included', 'Takes any 50 mm plate'],
    specs: [['Bar', 'Chromed steel, 120 cm, 9 kg'], ['Plates', 'Cast iron with hand holes'], ['Sleeve', '50 mm']],
    photos: ['dheu-1', 'dheu-2', 'dheu-3'], option: 'Plates', floor: [180, 120],
    variants: [v('2 × 5 kg', 8900, 19, 6), v('2 × 10 kg', 11200, 29, 5)],
  },
  {
    slug: 'shiri-adjustable-bench', name: 'Shiri', means: 'Stairs', what: 'Adjustable bench',
    goals: ['strength'], muscles: ['chest', 'shoulders', 'back', 'core'],
    summary: 'Seven steps from flat to upright on a toothed steel ladder.',
    points: ['Seat and back move separately', 'Holds 300 kg', 'Rolls away on two wheels'],
    specs: [['Frame', 'Steel, 60 × 60 mm tube'], ['Length', '128 cm'], ['Height', '44 cm flat']],
    photos: ['shiri-1', 'shiri-2'], option: 'Model', floor: [200, 130],
    variants: [v('Seven-step', 18900, 34, 4)],
  },
  {
    slug: 'chaka-flip-tyre', name: 'Chaka', means: 'Wheel', what: 'Flip tyre',
    goals: ['strength', 'conditioning'], muscles: ['legs', 'back', 'arms', 'core'],
    summary: 'A retired tractor tyre, scrubbed clean. Lift one side, push, repeat.',
    points: ['Best on grass, sand or a garage floor', 'Doubles as a jump box', 'Steel wire checked and trimmed'],
    specs: [['Outer size', '120 cm and 140 cm'], ['Tread', 'Agricultural, 4 cm deep'], ['Surface', 'Outdoor or rubber floor']],
    photos: ['chaka-1', 'chaka-3', 'chaka-2', 'chaka-4'], option: 'Weight', floor: [300, 180],
    variants: [v('60 kg', 7500, 60, 3), v('90 kg', 9800, 90, 2)],
  },
  {
    slug: 'taal-climbing-rope', name: 'Taal', means: 'Palmyra palm', what: 'Climbing rope',
    goals: ['strength', 'conditioning'], muscles: ['back', 'arms', 'core'],
    summary: 'Thick twisted rope for climbing, or for pulling yourself up from the floor.',
    points: ['Bound end that will not fray', 'Steel eye and hook for a ceiling beam', 'Hold it for ten seconds to start'],
    specs: [['Fibre', 'Manila'], ['Thickness', '38 mm'], ['Holds', '250 kg']],
    photos: ['taal-1', 'taal-2'], option: 'Length', floor: [150, 150],
    variants: [v('3 m', 3400, 4, 8), v('5 m', 4900, 6, 5)],
  },
  {
    slug: 'jhul-roof-bar', name: 'Jhul', means: 'To hang', what: 'Pull-up bar for a roof or yard',
    goals: ['strength'], muscles: ['back', 'arms', 'shoulders', 'core'],
    summary: 'Three grip widths in one bent bar, painted for monsoon weather.',
    points: ['Bolts to two posts or a stair wall', 'Wide, neutral and narrow grips', 'Holds 200 kg'],
    specs: [['Bar', 'Powder-coated steel, 34 mm'], ['Width', '180 cm'], ['Fixings', 'Eight anchor bolts included']],
    photos: ['jhul-1'], option: 'Model', floor: [180, 120],
    variants: [v('Three-grip', 6800, 16, 5)],
  },
  {
    slug: 'lomfo-jump-box', name: 'Lomfo', means: 'Leap', what: 'Soft jump box',
    goals: ['conditioning'], muscles: ['legs', 'core'],
    summary: 'Dense foam in a wipe-clean cover, so a missed jump costs you nothing.',
    points: ['No wooden edges', 'Boxes strap together', 'Non-slip base'],
    specs: [['Core', 'Layered foam'], ['Cover', 'Stitched vinyl'], ['Top', '90 × 75 cm']],
    photos: ['lomfo-1', 'lomfo-2'], option: 'Height', floor: [180, 120],
    variants: [v('30 cm', 8200, 11, 6), v('45 cm', 9900, 15, 4), v('60 cm', 11800, 19, 0)],
  },
  {
    slug: 'daab-medicine-ball', name: 'Daab', means: 'Green coconut', what: 'Medicine ball',
    goals: ['conditioning'], muscles: ['core', 'shoulders', 'chest'],
    summary: 'A grippy ball to twist with, throw and catch. About as heavy as it looks.',
    points: ['Two-colour textured grip', 'Bounces a little', 'Good for two people'],
    specs: [['Shell', 'Moulded rubber'], ['Size', '23 to 28 cm by weight'], ['Bounce', 'Low']],
    photos: ['daab-1', 'daab-2', 'daab-3'], option: 'Weight', floor: [150, 150],
    variants: [v('3 kg', 2100, 3, 13), v('5 kg', 2900, 5, 9), v('7 kg', 3700, 7, 6)],
  },
  {
    slug: 'kodbel-slam-ball', name: 'Kodbel', means: 'Wood apple', what: 'Slam ball',
    goals: ['conditioning', 'strength'], muscles: ['core', 'legs', 'shoulders'],
    summary: 'Hard shell, no bounce. Lift it over your head and throw it at the floor.',
    points: ['Sand filled', 'Does not roll away', 'Check with the flat below first'],
    specs: [['Shell', 'Thick rubber'], ['Size', '28 cm'], ['Bounce', 'None']],
    photos: ['kodbel-1'], option: 'Weight', floor: [150, 150],
    variants: [v('8 kg', 3300, 8, 8), v('12 kg', 4300, 12, 5)],
  },
  {
    slug: 'dori-skipping-rope', name: 'Dori', means: 'Rope', what: 'Skipping rope',
    goals: ['conditioning', 'boxing'], muscles: ['legs', 'shoulders'],
    summary: 'The cheapest hard workout there is. Weighs less than a mango.',
    points: ['Bearings in both handles', 'Cut to length with scissors', 'Foam grips'],
    specs: [['Cord', 'PVC, 5 mm'], ['Length', '3 m, adjustable'], ['Handles', '15 cm']],
    photos: ['dori-1', 'dori-2'], option: 'Model', floor: [150, 200],
    variants: [v('Standard', 490, 0.3, 40)],
  },
  {
    slug: 'ghushi-boxing-gloves', name: 'Ghushi', means: 'Punch', what: 'Boxing gloves',
    goals: ['boxing', 'conditioning'], muscles: ['arms', 'shoulders', 'core'],
    summary: 'Padded training gloves for mitts, shields and bags.',
    points: ['Hook-and-loop cuff you can close alone', 'Vented palm', 'Pick 12 oz if you are not sure'],
    specs: [['Outer', 'Synthetic leather'], ['Padding', 'Three-layer foam'], ['Use', 'Training, not competition']],
    photos: ['ghushi-1', 'ghushi-2'], option: 'Colour and size',
    variants: [
      v('Black and red, 10 oz', 3200, 0.8, 7), v('Black and red, 12 oz', 3200, 0.9, 9), v('Black and red, 14 oz', 3400, 1, 0),
      v('Red, 12 oz', 2900, 0.9, 6, ['ghushi-red']), v('Red, 14 oz', 3100, 1, 4, ['ghushi-red']),
    ],
  },
  {
    slug: 'thappor-focus-mitts', name: 'Thappor', means: 'Slap', what: 'Focus mitts, pair',
    goals: ['boxing'], muscles: ['arms', 'shoulders', 'core'],
    summary: 'For the person being punched at. Curved, so the glove lands in the middle.',
    points: ['Pocket for your fingertips', 'Extra padding behind the target', 'Sold as a pair'],
    specs: [['Outer', 'Synthetic leather'], ['Size', '25 × 20 cm'], ['Closure', 'Adjustable strap']],
    photos: ['thappor-1', 'thappor-2'], option: 'Model',
    variants: [v('Curved', 2400, 0.8, 8)],
  },
  {
    slug: 'lathi-kick-shield', name: 'Lathi', means: 'Kick', what: 'Kick shield',
    goals: ['boxing', 'conditioning'], muscles: ['legs', 'core'],
    summary: 'A thick curved pad with handles on the back, for kicks, knees and shoulder charges.',
    points: ['Two people needed', 'Two handles and an arm strap', 'Wipes clean'],
    specs: [['Outer', 'Synthetic leather'], ['Size', '60 × 35 × 15 cm'], ['Padding', 'Layered foam']],
    photos: ['lathi-1', 'lathi-2', 'lathi-3'], option: 'Model', floor: [250, 150],
    variants: [v('Large', 3900, 2.2, 6)],
  },
  {
    slug: 'beron-foam-roller', name: 'Beron', means: 'Rolling pin', what: 'Textured foam roller',
    goals: ['mobility'], muscles: ['legs', 'back'],
    summary: 'Roll it under tired legs. It works on you the way a rolling pin works on dough.',
    points: ['Ridges and flat zones', 'Hollow core for socks and bands', 'Holds 150 kg'],
    specs: [['Foam', 'EVA on a hard core'], ['Size', '33 × 14 cm'], ['Firmness', 'Medium']],
    photos: ['beron-blue-1'], option: 'Colour', floor: [180, 80],
    variants: [v('Blue', 1450, 0.9, 15, ['beron-blue-1', 'beron-blue-2', 'beron-blue-3']), v('Black', 1450, 0.9, 12, ['beron-black-1', 'beron-black-2'])],
  },
  {
    slug: 'kolagach-long-roller', name: 'Kolagach', means: 'Banana tree', what: 'Long smooth roller',
    goals: ['mobility'], muscles: ['back', 'core'],
    summary: 'Long enough to lie along, from your head to the end of your spine.',
    points: ['Smooth and softer than Beron', 'Good for balance work', 'Stands in a corner'],
    specs: [['Foam', 'Closed-cell'], ['Size', '90 × 15 cm'], ['Firmness', 'Soft']],
    photos: ['kolagach-1', 'kolagach-2'], option: 'Colour', floor: [180, 100],
    variants: [v('Leaf green', 1900, 0.8, 7)],
  },
  {
    slug: 'madur-training-mat', name: 'Madur', means: 'Woven floor mat', what: 'Training mat, 6 mm',
    goals: ['mobility', 'conditioning'], muscles: ['core', 'back', 'legs'],
    summary: 'A mat for stretching, sit-ups and everything done lying down.',
    points: ['Grips tiles and polished concrete', 'Rinse and hang to dry', 'Carry strap included'],
    specs: [['Material', 'PVC foam'], ['Size', '173 × 61 cm'], ['Thickness', '6 mm']],
    photos: ['madur-teal-1'], option: 'Colour', floor: [190, 80],
    variants: [
      v('Teal', 1200, 1.1, 16, ['madur-teal-1', 'madur-teal-2']), v('Purple', 1200, 1.1, 9, ['madur-purple-1', 'madur-purple-2']),
      v('Plum', 1200, 1.1, 5, ['madur-plum-1', 'madur-plum-2']), v('Pink', 1200, 1.1, 0, ['madur-pink-1']),
    ],
  },
  {
    slug: 'toshok-thick-mat', name: 'Toshok', means: 'Mattress', what: 'Thick mat, 15 mm',
    goals: ['mobility', 'conditioning'], muscles: ['core', 'back'],
    summary: 'Extra padding for knees, elbows and hard outdoor courts.',
    points: ['Two colours, so you know which side is down', 'Closed foam keeps sweat out', 'Lighter than it looks'],
    specs: [['Material', 'NBR foam'], ['Size', '183 × 66 cm'], ['Thickness', '15 mm']],
    photos: ['toshok-1', 'toshok-2'], option: 'Colour', floor: [200, 90],
    variants: [v('Mint and coral', 2300, 1.6, 8)],
  },
  {
    slug: 'it-yoga-blocks', name: 'It', means: 'Brick', what: 'Yoga blocks, pair',
    goals: ['mobility'], muscles: ['core', 'legs'],
    summary: 'They bring the floor closer when you cannot reach it yet.',
    points: ['Rounded edges', 'Three heights by turning them', 'Sold as a pair'],
    specs: [['Foam', 'High-density EVA'], ['Size', '23 × 15 × 8 cm'], ['Holds', '150 kg']],
    photos: ['it-1', 'it-2'], option: 'Colour',
    variants: [v('Lilac', 950, 0.4, 20)],
  },
  {
    slug: 'patti-flat-band', name: 'Patti', means: 'Ribbon', what: 'Flat resistance band',
    goals: ['mobility', 'strength'], muscles: ['legs', 'shoulders', 'back'],
    summary: 'A wide stretchy ribbon. Tie it into a loop, or hold both ends.',
    points: ['Light resistance', 'Folds into a pocket', 'Latex-free'],
    specs: [['Material', 'TPE'], ['Width', '15 cm'], ['Pull', '2 to 5 kg']],
    photos: ['patti-1', 'patti-2', 'patti-3'], option: 'Length',
    variants: [v('1.5 m', 450, 0.1, 30), v('2 m', 550, 0.2, 24)],
  },
  {
    slug: 'rabar-strong-band', name: 'Rabar', means: 'Rubber', what: 'Strong loop band',
    goals: ['strength'], muscles: ['back', 'arms', 'shoulders', 'chest'],
    summary: 'One thick loop. It helps you with pull-ups and makes push-ups harder.',
    points: ['Layered, so it does not snap', 'Hooks over any bar', 'Medium resistance'],
    specs: [['Material', 'Natural latex'], ['Loop', '104 cm'], ['Pull', '10 to 25 kg']],
    photos: ['rabar-1', 'rabar-2'], option: 'Strength',
    variants: [v('Medium', 980, 0.3, 17)],
  },
  {
    slug: 'boitha-seated-puller', name: 'Boitha', means: 'Oar', what: 'Seated foot puller',
    goals: ['conditioning', 'strength'], muscles: ['back', 'arms', 'core'],
    summary: 'Feet in the loops, hands on the bar, lean back. Rowing without the river.',
    points: ['Foam on every contact point', 'Two tubes share the load', 'Works on a sofa'],
    specs: [['Tubes', 'Latex, 2 × 40 cm'], ['Bar', '25 cm'], ['Pull', '8 to 15 kg']],
    photos: ['boitha-1', 'boitha-2'], option: 'Colour', floor: [180, 80],
    variants: [v('Yellow', 720, 0.4, 19)],
  },
  {
    slug: 'komor-lifting-belt', name: 'Komor', means: 'Waist', what: 'Lifting belt',
    goals: ['strength'], muscles: ['back', 'core', 'legs'],
    summary: 'Something firm to brace against when the bar gets heavy.',
    points: ['Contoured to sit above the hips', 'Steel loop and wide strap', 'Soft lining'],
    specs: [['Outer', 'Nylon over foam'], ['Width', '15 cm at the back'], ['Closure', 'Hook and loop']],
    photos: ['komor-1', 'komor-2'], option: 'Waist',
    variants: [v('65 to 80 cm', 1850, 0.5, 6), v('80 to 95 cm', 1850, 0.5, 10), v('95 to 110 cm', 1850, 0.6, 2)],
  },
  {
    slug: 'mutho-training-gloves', name: 'Mutho', means: 'Fist', what: 'Fingerless gloves',
    goals: ['strength'], muscles: ['arms', 'back'],
    summary: 'Palm padding for bars and handles, with your fingertips left free.',
    points: ['Padded suede palm', 'Wrist strap', 'Machine wash cold'],
    specs: [['Palm', 'Synthetic suede'], ['Back', 'Stretch mesh'], ['Closure', 'Wrist strap']],
    photos: ['mutho-1'], option: 'Size',
    variants: [v('S', 890, 0.1, 5), v('M', 890, 0.1, 11), v('L', 890, 0.1, 0)],
  },
  {
    slug: 'kolshi-steel-bottle', name: 'Kolshi', means: 'Water pitcher', what: 'Steel bottle, 500 ml',
    goals: ['conditioning', 'mobility'], muscles: [],
    summary: 'Double-walled steel. Ice from the morning is still there after training.',
    points: ['Cold for 18 hours, hot for 8', 'Fits a bicycle cage', 'Screw cap with a silicone ring'],
    specs: [['Material', 'Stainless steel'], ['Holds', '500 ml'], ['Height', '26 cm']],
    photos: ['kolshi-orange'], option: 'Colour',
    variants: [v('Orange', 1100, 0.3, 14, ['kolshi-orange']), v('Rose', 1100, 0.3, 9, ['kolshi-pink']), v('Slate', 1100, 0.3, 12, ['kolshi-slate'])],
  },
]

const bySlug = new Map(products.map((p) => [p.slug, p]))
export const findProduct = (slug: string | undefined) => bySlug.get(slug ?? '')
export const findVariant = (product: Product | undefined, id: string | null | undefined) => product?.variants.find((x) => x.id === id)
export const firstInStock = (product: Product) => product.variants.find((x) => x.stock > 0) ?? product.variants[0]!
export const photosOf = (product: Product, variant?: Variant) => variant?.photos ?? product.photos
export const inStock = (product: Product) => product.variants.some((x) => x.stock > 0)
export const fromPrice = (product: Product) => Math.min(...product.variants.map((x) => x.price))
export const heaviest = (product: Product) => Math.max(...product.variants.map((x) => x.kg))
export const lightest = (product: Product) => Math.min(...product.variants.map((x) => x.kg))
