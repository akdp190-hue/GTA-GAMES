import { Game } from './types';
import regeneratedImage from './assets/images/regenerated_image_1780768840967.jpg';
import regeneratedImageGtaV from './assets/images/regenerated_image_1780768916371.jpg';
import regeneratedImageGtaIv from './assets/images/regenerated_image_1780769065797.jpg';
import regeneratedImageGtaSa from './assets/images/regenerated_image_1780769069138.jpg';
import regeneratedImageGtaIii from './assets/images/regenerated_image_1780769212464.jpg';

import regeneratedImageGtaVc from './assets/images/regenerated_image_1780769394551.jpg';
import regeneratedImageGtaVcs from './assets/images/regenerated_image_1780771346206.jpg';
import regeneratedImageGtaLcs from './assets/images/regenerated_image_1780771466951.jpg';

export const gamesData: Game[] = [
  {
    id: 'gta-vi',
    name: 'GTA VI',
    shortDescription: 'Next-gen Vice City crime experience.',
    description: 'Next-gen Vice City crime experience. Return to the neon-soaked streets in the most immersive open-world game ever created.',
    coverUrl: regeneratedImage,
    heroUrl: regeneratedImage,
    isTrending: true,
    categories: [
      {
        id: 'weapons',
        name: 'Weapons Cheats',
        cheats: [
          { id: 'w1', name: 'Weapon Set 1', code: 'R1, R2, L1, R2, Left, Down, Right, Up, Left, Down, Right, Up', platform: 'PS' },
          { id: 'w2', name: 'Max Ammo', code: 'UP, UP, DOWN, DOWN, LEFT, RIGHT, LEFT, RIGHT, B, A', platform: 'Xbox' },
        ]
      },
      {
        id: 'health',
        name: 'Health Cheats',
        cheats: [
          { id: 'h1', name: 'Full Health & Armor', code: 'TURTLE', platform: 'PC' },
        ]
      }
    ]
  },
  {
    id: 'gta-v',
    name: 'GTA V',
    shortDescription: 'Los Santos open-world adventure.',
    description: 'Experience the interwoven stories of Franklin, Michael, and Trevor in the sprawling city of Los Santos and Blaine County.',
    coverUrl: regeneratedImageGtaV,
    heroUrl: regeneratedImageGtaV,
    categories: [
      {
        id: 'health',
        name: 'Health Cheats',
        cheats: [
          { id: 'v-h1', name: 'Max Health and Armor', code: 'CIRCLE, L1, TRIANGLE, R2, X, SQUARE, CIRCLE, RIGHT, SQUARE, L1, L1, L1', platform: 'PS' },
          { id: 'v-h2', name: 'Invincibility (5 mins)', code: 'RIGHT, X, RIGHT, LEFT, RIGHT, R1, RIGHT, LEFT, X, TRIANGLE', platform: 'PS' }
        ]
      },
      {
        id: 'vehicles',
        name: 'Vehicle Cheats',
        cheats: [
          { id: 'v-v1', name: 'Spawn Buzzard', code: 'BUZZOFF', platform: 'PC' },
          { id: 'v-v2', name: 'Spawn Comet', code: 'COMET', platform: 'PC' }
        ]
      }
    ]
  },
  {
    id: 'gta-iv',
    name: 'GTA IV',
    shortDescription: "Niko Bellic's Liberty City story.",
    description: 'What does the American Dream mean today? For Niko Bellic, fresh off the boat from Europe, it is the hope he can escape his past.',
    coverUrl: regeneratedImageGtaIv,
    heroUrl: regeneratedImageGtaIv,
    categories: [
      {
        id: 'health',
        name: 'Health Cheats',
        cheats: [
          { id: 'iv-h1', name: 'Health and Weapons', code: '482-555-0100', platform: 'All' },
          { id: 'iv-h2', name: 'Armor', code: '362-555-0100', platform: 'All' }
        ]
      },
      {
        id: 'wanted',
        name: 'Wanted Level Cheats',
        cheats: [
          { id: 'iv-w1', name: 'Clear Wanted Level', code: '267-555-0100', platform: 'All' },
          { id: 'iv-w2', name: 'Raise Wanted Level', code: '267-555-0150', platform: 'All' }
        ]
      }
    ]
  },
  {
    id: 'gta-sa',
    name: 'GTA San Andreas',
    shortDescription: "CJ's legendary gang journey.",
    description: 'Five years ago, Carl Johnson escaped from the pressures of life in Los Santos, San Andreas, a city tearing itself apart with gang trouble, drugs and corruption.',
    coverUrl: regeneratedImageGtaSa,
    heroUrl: regeneratedImageGtaSa,
    categories: [
      {
        id: 'money',
        name: 'Money Cheats',
        cheats: [
          { id: 'sa-m1', name: '$250,000, Full Health & Armor', code: 'HESOYAM', platform: 'PC' }
        ]
      },
      {
        id: 'fun',
        name: 'Fun Cheats',
        cheats: [
          { id: 'sa-f1', name: 'Flying Cars', code: 'CHITTYCHITTYBANGBANG', platform: 'PC' },
          { id: 'sa-f2', name: 'Jetpack', code: 'ROCKETMAN', platform: 'PC' }
        ]
      }
    ]
  },
  {
    id: 'gta-vc',
    name: 'GTA Vice City',
    shortDescription: "Tommy Vercetti's rise to power.",
    description: 'Welcome to the 1980s. From the decade of big hair, excess and pastel suits comes a story of one man\'s rise to the top of the criminal pile.',
    coverUrl: regeneratedImageGtaVc,
    heroUrl: regeneratedImageGtaVc,
    categories: [
      {
        id: 'weapons',
        name: 'Weapons Cheats',
        cheats: [
          { id: 'vc-w1', name: 'Weapon Set 1', code: 'THUGSTOOLS', platform: 'PC' },
          { id: 'vc-w2', name: 'Weapon Set 2', code: 'PROFESSIONALTOOLS', platform: 'PC' },
          { id: 'vc-w3', name: 'Weapon Set 3', code: 'NUTTERTOOLS', platform: 'PC' }
        ]
      },
      {
        id: 'health',
        name: 'Health Cheats',
        cheats: [
          { id: 'vc-h1', name: 'Full Health', code: 'ASPIRINE', platform: 'PC' },
          { id: 'vc-h2', name: 'Full Armor', code: 'PRECIOUSPROTECTION', platform: 'PC' }
        ]
      }
    ]
  },
  {
    id: 'gta-iii',
    name: 'GTA III',
    shortDescription: 'The game that changed open worlds.',
    description: 'The sprawling crime epic that changed open-world games forever. Welcome to Liberty City. Where it all began.',
    coverUrl: regeneratedImageGtaIii,
    heroUrl: regeneratedImageGtaIii,
    categories: [
      {
        id: 'money',
        name: 'Money Cheats',
        cheats: [
          { id: 'iii-m1', name: 'More Money ($250,000)', code: 'IFIWEREARICHMAN', platform: 'PC' }
        ]
      },
      {
        id: 'fun',
        name: 'Fun Cheats',
        cheats: [
          { id: 'iii-f1', name: 'Flying Vehicles', code: 'CHITTYCHITTYBB', platform: 'PC' },
          { id: 'iii-f2', name: 'Pedestrians Riot', code: 'ITSALLGOINGMAAAD', platform: 'PC' }
        ]
      }
    ]
  },
  {
    id: 'gta-lcs',
    name: 'GTA Liberty City Stories',
    shortDescription: 'A new chapter in Liberty City.',
    description: 'There are a million stories in Liberty City. This one changes everything. Toni Cipriani returns home to help the Leone family.',
    coverUrl: regeneratedImageGtaLcs,
    heroUrl: regeneratedImageGtaLcs,
    categories: [
      {
        id: 'weapons',
        name: 'Weapons Cheats',
        cheats: [
          { id: 'lcs-w1', name: 'Weapon Set 1', code: 'UP, SQUARE, SQUARE, DOWN, LEFT, SQUARE, SQUARE, RIGHT', platform: 'PS' }
        ]
      }
    ]
  },
  {
    id: 'gta-vcs',
    name: 'GTA Vice City Stories',
    shortDescription: 'The story before Vice City.',
    description: 'Vice City, 1984. Opportunity abounds in a city emerging from the swamps, its growth fueled by the violent power struggle in a lucrative illicit trade.',
    coverUrl: regeneratedImageGtaVcs,
    heroUrl: regeneratedImageGtaVcs,
    categories: [
      {
        id: 'weapons',
        name: 'Weapons Cheats',
        cheats: [
          { id: 'vcs-w1', name: 'Weapon Set 1', code: 'LEFT, RIGHT, X, UP, DOWN, SQUARE, LEFT, RIGHT', platform: 'PS' }
        ]
      }
    ]
  }
];
