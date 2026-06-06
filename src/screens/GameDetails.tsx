import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, Search, Calendar, Disc, DollarSign, TrendingUp, Cpu, MemoryStick, Monitor, HardDrive, LayoutTemplate, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gamesData } from '../data';
import { useAppStore } from '../store';
import { cn } from '../lib/utils';
import { Cheat } from '../types';

export function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const game = gamesData.find((g) => g.id === id);
  
  const { toggleFavorite, favorites, recordGameView } = useAppStore();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePlatform, setActivePlatform] = useState<'XBOX' | 'PLAYSTATION' | 'PC'>('PLAYSTATION');
  
  useEffect(() => {
    if (game) {
      recordGameView(game.id);
    }
  }, [game, recordGameView]);

  if (!game) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#F5F6FA]">
        <p>Game not found</p>
        <button onClick={() => navigate('/home')} className="ml-4 text-blue-500">Go back</button>
      </div>
    );
  }

  // Mock data for the layout to match the prompt
  const stats = [
    { label: 'Release Date', value: 'Oct 22, 2001', icon: Calendar },
    { label: 'Copies Sold', value: '14.5 Million', icon: Disc },
    { label: 'Total Profit', value: '$400M+', icon: TrendingUp },
    { label: 'Investment', value: '$5M', icon: DollarSign },
  ];

  const requirements = [
    { label: 'CPU', value: 'Pentium III\n450 MHz', icon: Cpu },
    { label: 'RAM', value: '96 MB', icon: MemoryStick },
    { label: 'GPU', value: '16 MB\nVideo Card', icon: Monitor },
    { label: 'STORAGE', value: '500 MB\nSpace', icon: HardDrive },
    { label: 'OS', value: 'Windows\n98/ME/2K/XP', icon: LayoutTemplate },
  ];

  const platforms = ['XBOX', 'PLAYSTATION', 'PC'] as const;

  // Mock comprehensive categories to match the reference design explicitly requested
  const allMockCategories = [
    { 
      id: 'player', 
      name: 'Player Cheats', 
      cheats: [
        { id: 'p1', name: 'Invincibility', code: 'PAINKILLER', platform: 'PC' },
        { id: 'p1x', name: 'Invincibility', code: 'Right, A, Right, Left, Right, RB, Right, Left, A, Y', platform: 'XBOX' },
        { id: 'p1p', name: 'Invincibility', code: 'Right, ✕, Right, Left, Right, R1, Right, Left, ✕, △', platform: 'PLAYSTATION' },
        
        { id: 'p2', name: 'Max Health & Armor', code: 'TURTLE', platform: 'PC' },
        { id: 'p2x', name: 'Max Health & Armor', code: 'B, LB, Y, RT, A, X, B, Right, X, LB, LB, LB', platform: 'XBOX' },
        { id: 'p2p', name: 'Max Health & Armor', code: '○, L1, △, R2, ✕, □, ○, Right, □, L1, L1, L1', platform: 'PLAYSTATION' },
        
        { id: 'p3', name: 'Recharge Special Ability', code: 'POWERUP', platform: 'PC' },
        { id: 'p3x', name: 'Recharge Special Ability', code: 'A, A, X, RB, LB, A, Right, Left, A', platform: 'XBOX' },
        { id: 'p3p', name: 'Recharge Special Ability', code: '✕, ✕, □, R1, L1, ✕, Right, Left, ✕', platform: 'PLAYSTATION' },
        
        { id: 'p4', name: 'Fast Run', code: 'CATCHME', platform: 'PC' },
        { id: 'p4x', name: 'Fast Run', code: 'Y, Left, Right, Right, LT, LB, X', platform: 'XBOX' },
        { id: 'p4p', name: 'Fast Run', code: '△, Left, Right, Right, L2, L1, □', platform: 'PLAYSTATION' },
        
        { id: 'p5', name: 'Fast Swim', code: 'GOTGILLS', platform: 'PC' },
        { id: 'p5x', name: 'Fast Swim', code: 'Left, Left, LB, Right, Right, RT, Left, LT, Right', platform: 'XBOX' },
        { id: 'p5p', name: 'Fast Swim', code: 'Left, Left, L1, Right, Right, R2, Left, L2, Right', platform: 'PLAYSTATION' },
        
        { id: 'p6', name: 'Super Jump', code: 'HOPTOIT', platform: 'PC' },
        { id: 'p6x', name: 'Super Jump', code: 'Left, Left, Y, Y, Right, Right, Left, Right, X, RB, RT', platform: 'XBOX' },
        { id: 'p6p', name: 'Super Jump', code: 'L2, L2, □, ○, ○, L2, □, □, Left, Right, ✕', platform: 'PLAYSTATION' },
        
        { id: 'p7', name: 'Skyfall', code: 'SKYFALL', platform: 'PC' },
        { id: 'p7x', name: 'Skyfall', code: 'LB, LT, RB, RT, Left, Right, Left, Right, LB, LT, RB, RT', platform: 'XBOX' },
        { id: 'p7p', name: 'Skyfall', code: 'L1, L2, R1, R2, Left, Right, Left, Right, L1, L2, R1, R2', platform: 'PLAYSTATION' },
        
        { id: 'p8', name: 'Drunk Mode', code: 'LIQUOR', platform: 'PC' },
        { id: 'p8x', name: 'Drunk Mode', code: 'Y, Right, Right, Left, Right, X, B, Left', platform: 'XBOX' },
        { id: 'p8p', name: 'Drunk Mode', code: '△, Right, Right, Left, Right, □, ○, Left', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'weapons',
      name: 'Weapons Cheats',
      cheats: [
        { id: 'w1', name: 'All Weapons', code: 'TOOLUP', platform: 'PC' },
        { id: 'w2', name: 'Explosive Ammo', code: 'HIGHEX', platform: 'PC' },
        { id: 'w3', name: 'Explosive Melee', code: 'HOTHANDS', platform: 'PC' },
        { id: 'w4', name: 'Flaming Bullets', code: 'INCENDIARY', platform: 'PC' },
        { id: 'w5', name: 'Slow Motion Aim', code: 'DEADEYE', platform: 'PC' },
      ]
    },
    {
      id: 'wanted',
      name: 'Wanted Level Cheats',
      cheats: [
        { id: 'wa1', name: 'Raise Wanted Level', code: 'FUGITIVE', platform: 'PC' },
        { id: 'wa2', name: 'Lower Wanted Level', code: 'LAWYERUP', platform: 'PC' },
      ]
    },
    {
      id: 'world',
      name: 'World Cheats',
      cheats: [
        { id: 'wo1', name: 'Change Weather', code: 'MAKEITRAIN', platform: 'PC' },
        { id: 'wo2', name: 'Moon Gravity', code: 'FLOATER', platform: 'PC' },
        { id: 'wo3', name: 'Slow Motion', code: 'SLOWMO', platform: 'PC' },
        { id: 'wo4', name: 'Sliding Cars', code: 'SNOWDAY', platform: 'PC' },
      ]
    },
    {
      id: 'vehicles',
      name: 'Vehicle Spawn Cheats',
      cheats: [
        { id: 'v1', name: 'Buzzard Helicopter', code: 'BUZZOFF', platform: 'PC' },
        { id: 'v2', name: 'Stunt Plane', code: 'BARNSTORM', platform: 'PC' },
        { id: 'v3', name: 'Comet Sports Car', code: 'COMET', platform: 'PC' },
        { id: 'v4', name: 'Rapid GT', code: 'RAPIDGT', platform: 'PC' },
        { id: 'v5', name: 'Sanchez Dirt Bike', code: 'OFFROAD', platform: 'PC' },
        { id: 'v6', name: 'BMX Bike', code: 'BANDIT', platform: 'PC' },
        { id: 'v7', name: 'PCJ-600 Bike', code: 'ROCKET', platform: 'PC' },
        { id: 'v8', name: 'Trashmaster', code: 'TRASHED', platform: 'PC' },
        { id: 'v9', name: 'Stretch Limo', code: 'VINEWOOD', platform: 'PC' },
        { id: 'v10', name: 'Caddy', code: 'HOLEIN1', platform: 'PC' },
        { id: 'v11', name: 'Duster Plane', code: 'FLYSPRAY', platform: 'PC' },
      ]
    }
  ];

  const gtaIVCategories = [
    {
      id: 'iv-player',
      name: 'Player & World Cheats',
      cheats: [
        { id: 'iv1', name: 'Health + Armor + Ammo', code: '482-555-0100', platform: 'All' },
        { id: 'iv2', name: 'Health + Armor', code: '362-555-0100', platform: 'All' },
        { id: 'iv3', name: 'Weapons Set 1', code: '486-555-0150', platform: 'All' },
        { id: 'iv4', name: 'Weapons Set 2', code: '486-555-0100', platform: 'All' },
        { id: 'iv5', name: 'Increase Wanted Level', code: '267-555-0150', platform: 'All' },
        { id: 'iv6', name: 'Remove Wanted Level', code: '267-555-0100', platform: 'All' },
        { id: 'iv7', name: 'Change Weather', code: '468-555-0100', platform: 'All' },
        { id: 'iv8', name: 'Song Information', code: '948-555-0100', platform: 'All' },
      ]
    },
    {
      id: 'iv-vehicles',
      name: 'Vehicle Spawn Cheats',
      cheats: [
        { id: 'iv-v1', name: 'Annihilator Helicopter', code: '359-555-0100', platform: 'All' },
        { id: 'iv-v2', name: 'Jetmax Boat', code: '938-555-0100', platform: 'All' },
        { id: 'iv-v3', name: 'NRG-900 Bike', code: '625-555-0100', platform: 'All' },
        { id: 'iv-v4', name: 'Sanchez Bike', code: '625-555-0150', platform: 'All' },
        { id: 'iv-v5', name: 'Cognoscenti', code: '227-555-0142', platform: 'All' },
        { id: 'iv-v6', name: 'Comet', code: '227-555-0175', platform: 'All' },
        { id: 'iv-v7', name: 'FIB Buffalo', code: '227-555-0100', platform: 'All' },
        { id: 'iv-v8', name: 'Super GT', code: '227-555-0168', platform: 'All' },
        { id: 'iv-v9', name: 'Turismo', code: '227-555-0147', platform: 'All' },
      ]
    },
    {
      id: 'iv-tlad',
      name: 'The Lost and Damned (TLAD)',
      cheats: [
        { id: 'iv-tl1', name: 'Double T', code: '245-555-0125', platform: 'All' },
        { id: 'iv-tl2', name: 'Hakuchou', code: '245-555-0199', platform: 'All' },
        { id: 'iv-tl3', name: 'Hexer', code: '245-555-0150', platform: 'All' },
        { id: 'iv-tl4', name: 'Innovation', code: '245-555-0100', platform: 'All' },
        { id: 'iv-tl5', name: 'Gang Burrito', code: '826-555-0150', platform: 'All' },
        { id: 'iv-tl6', name: 'Slamvan', code: '826-555-0100', platform: 'All' },
      ]
    },
    {
      id: 'iv-tbogt',
      name: 'The Ballad of Gay Tony (TBOGT)',
      cheats: [
        { id: 'iv-tg1', name: 'Explosive Sniper Ammo', code: '486-555-2526', platform: 'All' },
        { id: 'iv-tg2', name: 'Super Punch', code: '276-555-2666', platform: 'All' },
        { id: 'iv-tg3', name: 'Spawn Parachute', code: '359-555-7272', platform: 'All' },
        { id: 'iv-tg4', name: 'APC Tank', code: '272-555-8265', platform: 'All' },
        { id: 'iv-tg5', name: 'Akuma', code: '625-555-0200', platform: 'All' },
        { id: 'iv-tg6', name: 'Bullet GT', code: '227-555-9666', platform: 'All' },
        { id: 'iv-tg7', name: 'Buzzard Helicopter', code: '359-555-2899', platform: 'All' },
        { id: 'iv-tg8', name: 'Floater Boat', code: '938-555-0150', platform: 'All' },
        { id: 'iv-tg9', name: 'Vader', code: '625-555-3273', platform: 'All' },
      ]
    }
  ];

  const gtaVCCategories = [
    {
      id: 'vc-player',
      name: 'Player & Outfit Cheats',
      cheats: [
        { id: 'vc1', name: 'Full Health', code: 'ASPIRINE', platform: 'PC' },
        { id: 'vc1p', name: 'Full Health', code: 'L1, L2, R1, R2, UP, DOWN, LEFT, RIGHT', platform: 'PLAYSTATION' },
        { id: 'vc2', name: 'Full Armor', code: 'PRECIOUSPROTECTION', platform: 'PC' },
        { id: 'vc2p', name: 'Full Armor', code: 'R1, R2, L1, L2, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'vc3', name: '$250,000 Money', code: 'IFIWEREARICHMAN', platform: 'PC' },
        { id: 'vc3p', name: '$250,000 Money', code: 'R1, R2, L1, LEFT, DOWN, RIGHT, UP, LEFT', platform: 'PLAYSTATION' },
        { id: 'vc4', name: 'Lower Wanted Level', code: 'LEAVEMEALONE', platform: 'PC' },
        { id: 'vc4p', name: 'Lower Wanted Level', code: 'R1, R1, CIRCLE, R2, UP, DOWN, UP, DOWN', platform: 'PLAYSTATION' },
        { id: 'vc5', name: 'Increase Wanted Level', code: 'YOUWONTTAKEMEALIVE', platform: 'PC' },
        { id: 'vc5p', name: 'Increase Wanted Level', code: 'R1, R1, CIRCLE, R2, LEFT, RIGHT, LEFT, RIGHT', platform: 'PLAYSTATION' },
        { id: 'vc6', name: 'Tommy Smokes', code: 'CERTAINDEATH', platform: 'PC' },
        { id: 'vc7', name: 'Casual Clothes', code: 'STILLLIKEDRESSINGUP', platform: 'PC' },
        { id: 'vc8', name: 'Ricardo Diaz Outfit', code: 'CHEATSHAVEBEENCRACKED', platform: 'PC' },
        { id: 'vc9', name: 'Cop Outfit', code: 'LOOKLIKELANCE', platform: 'PC' },
        { id: 'vc10', name: 'Lance Outfit', code: 'LOOKLIKEHILARY', platform: 'PC' },
      ]
    },
    {
      id: 'vc-weapons',
      name: 'Weapons',
      cheats: [
        { id: 'vc11', name: 'All Weapons Set 1', code: 'THUGSTOOLS', platform: 'PC' },
        { id: 'vc11p', name: 'Weapons Set 1', code: 'R1, R2, L1, R2, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'vc12', name: 'All Weapons Set 2', code: 'PROFESSIONALTOOLS', platform: 'PC' },
        { id: 'vc13', name: 'All Weapons Set 3', code: 'NUTTERTOOLS', platform: 'PC' },
      ]
    },
    {
      id: 'vc-vehicles',
      name: 'Vehicle Spawn Cheats',
      cheats: [
        { id: 'vc14', name: 'Bloodring Racer', code: 'TRAVELINSTYLE', platform: 'PC' },
        { id: 'vc15', name: 'Bloodring Racer #2', code: 'GETTHEREQUICKLY', platform: 'PC' },
        { id: 'vc16', name: 'Sabre Turbo', code: 'GETTHEREFAST', platform: 'PC' },
        { id: 'vc17', name: 'Hotring Racer', code: 'GETTHEREVERYFASTINDEED', platform: 'PC' },
        { id: 'vc18', name: 'Hotring Racer #2', code: 'GETTHEREAMAZINGLYFAST', platform: 'PC' },
        { id: 'vc19', name: 'Rhino Tank', code: 'PANZER', platform: 'PC' },
        { id: 'vc19p', name: 'Rhino Tank', code: 'CIRCLE, CIRCLE, L1, CIRCLE, CIRCLE, CIRCLE, L1, L2, R1, TRIANGLE, CIRCLE, TRIANGLE', platform: 'PLAYSTATION' },
        { id: 'vc20', name: 'Caddie', code: 'BETTERTHANWALKING', platform: 'PC' },
      ]
    },
    {
      id: 'vc-effects',
      name: 'Vehicle Effects & Traffic',
      cheats: [
        { id: 'vc21', name: 'Faster Cars', code: 'GETTHEREVERYFASTINDEED', platform: 'PC' },
        { id: 'vc22', name: 'Better Vehicle Handling', code: 'GRIPISEVERYTHING', platform: 'PC' },
        { id: 'vc23', name: 'Blow Up Nearby Cars', code: 'BIGBANG', platform: 'PC' },
        { id: 'vc23p', name: 'Blow Up Cars', code: 'R2, L2, R1, L1, L2, R2, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'vc24', name: 'Invisible Cars', code: 'WHEELSAREALLINEED', platform: 'PC' },
        { id: 'vc25', name: 'Green Traffic Lights', code: 'GREENLIGHT', platform: 'PC' },
        { id: 'vc26', name: 'Aggressive Drivers', code: 'MIAMITRAFFIC', platform: 'PC' },
        { id: 'vc27', name: 'Flying Cars', code: 'COMEFLYWITHME', platform: 'PC' },
        { id: 'vc27p', name: 'Flying Cars', code: 'RIGHT, R2, CIRCLE, R1, L2, DOWN, L1, R1', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'vc-world',
      name: 'Weather & World',
      cheats: [
        { id: 'vc28', name: 'Faster Movement', code: 'ONSPEED', platform: 'PC' },
        { id: 'vc29', name: 'Slower Movement', code: 'BOOOOOORING', platform: 'PC' },
        { id: 'vc30', name: 'Stormy Weather', code: 'CATSANDDOGS', platform: 'PC' },
        { id: 'vc30p', name: 'Stormy Weather', code: 'R2, X, L1, L1, L2, L2, L2, TRIANGLE', platform: 'PLAYSTATION' },
        { id: 'vc31', name: 'Sunny Weather', code: 'ALOVELYDAY', platform: 'PC' },
        { id: 'vc31p', name: 'Sunny Weather', code: 'R2, X, L1, L1, L2, L2, L2, CIRCLE', platform: 'PLAYSTATION' },
        { id: 'vc32', name: 'Foggy Weather', code: 'CANTSEEATHING', platform: 'PC' },
        { id: 'vc33', name: 'Night Time', code: 'LIFEISPASSINGMEBY', platform: 'PC' },
        { id: 'vc34', name: 'Female Peds Carry Weapons', code: 'CHICKSWITHGUNS', platform: 'PC' },
      ]
    }
  ];

  const gtaSACategories = [
    {
      id: 'sa-player',
      name: 'Player Cheats',
      cheats: [
        { id: 'sa1', name: 'Health, Armor & $250,000', code: 'HESOYAM', platform: 'PC' },
        { id: 'sa1p', name: 'Health, Armor & Money', code: 'R1, R2, L1, CROSS, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'sa1x', name: 'Health, Armor & Money', code: 'RB, RT, LB, A, LEFT, DOWN, RIGHT, UP', platform: 'XBOX' },
        { id: 'sa2', name: 'Infinite Health', code: 'BAGUVIX', platform: 'PC' },
        { id: 'sa3', name: 'Infinite Oxygen', code: 'CVWKXAM', platform: 'PC' },
        { id: 'sa4', name: 'Adrenaline Mode', code: 'ANOSEONGLASS', platform: 'PC' },
        { id: 'sa5', name: 'Commit Suicide', code: 'GOODBYECRUELWORLD', platform: 'PC' },
        { id: 'sa6', name: 'Never Get Hungry', code: 'AEDUWNV', platform: 'PC' },
        { id: 'sa7', name: 'Maximum Fat', code: 'BTCDBCB', platform: 'PC' },
        { id: 'sa8', name: 'Maximum Muscle', code: 'JYSDSOD', platform: 'PC' },
        { id: 'sa9', name: 'Skinny CJ', code: 'KVGYZQK', platform: 'PC' },
        { id: 'sa10', name: 'Huge Bunny Hop', code: 'KANGAROO', platform: 'PC' },
      ]
    },
    {
      id: 'sa-weapons',
      name: 'Weapons',
      cheats: [
        { id: 'sa11', name: 'Weapons Set 1', code: 'LXGIWYL', platform: 'PC' },
        { id: 'sa11p', name: 'Weapons Set 1', code: 'R1, R2, L1, R2, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'sa11x', name: 'Weapons Set 1', code: 'RB, RT, LB, RT, LEFT, DOWN, RIGHT, UP', platform: 'XBOX' },
        { id: 'sa12', name: 'Weapons Set 2', code: 'KJKSZPJ', platform: 'PC' },
        { id: 'sa13', name: 'Weapons Set 3', code: 'UZUMYMW', platform: 'PC' },
        { id: 'sa14', name: 'Infinite Ammo', code: 'FULLCLIP', platform: 'PC' },
        { id: 'sa15', name: 'Hitman Skill for All Weapons', code: 'PROFESSIONALKILLER', platform: 'PC' },
      ]
    },
    {
      id: 'sa-police',
      name: 'Police & Wanted Level',
      cheats: [
        { id: 'sa16', name: 'Remove Wanted Level', code: 'ASNAEB', platform: 'PC' },
        { id: 'sa17', name: '6-Star Wanted Level', code: 'LJSPQK', platform: 'PC' },
        { id: 'sa18', name: 'Increase Wanted Level', code: 'OSRBLHH', platform: 'PC' },
        { id: 'sa19', name: 'Never Wanted', code: 'AEZAKMI', platform: 'PC' },
        { id: 'sa19p', name: 'Never Wanted', code: 'CIRCLE, RIGHT, CIRCLE, RIGHT, LEFT, SQUARE, TRIANGLE, UP', platform: 'PLAYSTATION' },
        { id: 'sa19x', name: 'Never Wanted', code: 'B, RIGHT, B, RIGHT, LEFT, X, Y, UP', platform: 'XBOX' },
      ]
    },
    {
      id: 'sa-vehicles',
      name: 'Vehicle Spawn Cheats',
      cheats: [
        { id: 'sa20', name: 'Hunter Helicopter', code: 'OHDUDE', platform: 'PC' },
        { id: 'sa20p', name: 'Hunter Helicopter', code: 'CIRCLE, CROSS, L1, CIRCLE, CIRCLE, L1, CIRCLE, R1, R2, L2, L1, L1', platform: 'PLAYSTATION' },
        { id: 'sa20x', name: 'Hunter Helicopter', code: 'B, A, LB, B, B, LB, B, RB, RT, LT, LB, LB', platform: 'XBOX' },
        { id: 'sa21', name: 'Hydra Jet', code: 'JUMPJET', platform: 'PC' },
        { id: 'sa21p', name: 'Hydra Jet', code: 'TRIANGLE, TRIANGLE, SQUARE, CIRCLE, CROSS, L1, L1, DOWN, UP', platform: 'PLAYSTATION' },
        { id: 'sa21x', name: 'Hydra Jet', code: 'Y, Y, X, B, A, LB, LB, DOWN, UP', platform: 'XBOX' },
        { id: 'sa22', name: 'Rhino Tank', code: 'AIWPRTON', platform: 'PC' },
        { id: 'sa22p', name: 'Rhino Tank', code: 'CIRCLE, CIRCLE, L1, CIRCLE, CIRCLE, CIRCLE, L1, L2, R1, TRIANGLE, CIRCLE, TRIANGLE', platform: 'PLAYSTATION' },
        { id: 'sa22x', name: 'Rhino Tank', code: 'B, B, LB, B, B, B, LB, LT, RB, Y, B, Y', platform: 'XBOX' },
        { id: 'sa23', name: 'Tractor', code: 'JQNTDMH', platform: 'PC' },
        { id: 'sa24', name: 'Hotring Racer', code: 'VPJTQWV', platform: 'PC' },
        { id: 'sa25', name: 'Bloodring Banger', code: 'CQZIJMB', platform: 'PC' },
        { id: 'sa26', name: 'Taxi Nitro', code: 'VKYPQCF', platform: 'PC' },
        { id: 'sa27', name: 'Monster Truck', code: 'MONSTERMASH', platform: 'PC' },
        { id: 'sa28', name: 'Romero Hearse', code: 'AQTBCODX', platform: 'PC' },
        { id: 'sa29', name: 'Stunt Plane', code: 'FLYINGTOSTUNT', platform: 'PC' },
        { id: 'sa30', name: 'Caddy', code: 'RZHSUEW', platform: 'PC' },
        { id: 'sa31', name: 'Stretch Limousine', code: 'KRIJEBR', platform: 'PC' },
        { id: 'sa32', name: 'Rancher', code: 'JQNTDMH', platform: 'PC' },
        { id: 'sa33', name: 'Dozer', code: 'EEGCYXT', platform: 'PC' },
      ]
    },
    {
      id: 'sa-traffic',
      name: 'Traffic & Vehicle Cheats',
      cheats: [
        { id: 'sa34', name: 'Flying Cars', code: 'CHITTYCHITTYBANGBANG', platform: 'PC' },
        { id: 'sa34p', name: 'Flying Cars', code: 'UP, DOWN, L1, R1, L1, RIGHT, LEFT, L1, LEFT', platform: 'PLAYSTATION' },
        { id: 'sa34x', name: 'Flying Cars', code: 'UP, DOWN, LB, RB, LB, RIGHT, LEFT, LB, LEFT', platform: 'XBOX' },
        { id: 'sa35', name: 'Flying Boats', code: 'AFSNMSMW', platform: 'PC' },
        { id: 'sa36', name: 'Cars Can Fly Away on Impact', code: 'JCNRUAD', platform: 'PC' },
        { id: 'sa37', name: 'All Cars Have Nitro', code: 'SPEEDFREAK', platform: 'PC' },
        { id: 'sa38', name: 'Perfect Vehicle Handling', code: 'STICKLIKEGLUE', platform: 'PC' },
        { id: 'sa39', name: 'Traffic Lights Stay Green', code: 'ZEIIVG', platform: 'PC' },
        { id: 'sa40', name: 'Aggressive Drivers', code: 'YLTEICZ', platform: 'PC' },
        { id: 'sa41', name: 'Pink Traffic', code: 'LLQPFBN', platform: 'PC' },
        { id: 'sa42', name: 'Black Traffic', code: 'IOWDLAC', platform: 'PC' },
        { id: 'sa43', name: 'Cheap Cars', code: 'EVERYONEISPOOR', platform: 'PC' },
        { id: 'sa44', name: 'Fast Cars', code: 'EVERYONEISRICH', platform: 'PC' },
      ]
    },
    {
      id: 'sa-weather',
      name: 'Weather Cheats',
      cheats: [
        { id: 'sa45', name: 'Sunny Weather', code: 'AFZLLQLL', platform: 'PC' },
        { id: 'sa45p', name: 'Sunny Weather', code: 'L1, L2, R1, R2, R2, R1, L2, TRIANGLE', platform: 'PLAYSTATION' },
        { id: 'sa45x', name: 'Sunny Weather', code: 'LB, LT, RB, RT, RT, RB, LT, Y', platform: 'XBOX' },
        { id: 'sa46', name: 'Very Sunny Weather', code: 'ICIKPYH', platform: 'PC' },
        { id: 'sa47', name: 'Rainy Weather', code: 'AUIFRVQS', platform: 'PC' },
        { id: 'sa48', name: 'Foggy Weather', code: 'CFVFGMJ', platform: 'PC' },
        { id: 'sa49', name: 'Sandstorm', code: 'CWJXUOC', platform: 'PC' },
        { id: 'sa50', name: 'Cloudy Weather', code: 'ALNSFMZO', platform: 'PC' },
      ]
    },
    {
      id: 'sa-fun',
      name: 'Fun Cheats',
      cheats: [
        { id: 'sa51', name: 'Riot Mode', code: 'IOJUFZN', platform: 'PC' },
        { id: 'sa52', name: 'Elvis Everywhere', code: 'ASBHGRB', platform: 'PC' },
        { id: 'sa53', name: 'Beach Party Mode', code: 'CIKGCGX', platform: 'PC' },
        { id: 'sa54', name: 'Ninja Theme', code: 'AFPHULTL', platform: 'PC' },
        { id: 'sa55', name: 'Funhouse Theme', code: 'PRIEBJ', platform: 'PC' },
        { id: 'sa56', name: 'Recruit Anyone with Weapons', code: 'SJMAHPE', platform: 'PC' },
        { id: 'sa57', name: 'Recruit Anyone with Rocket Launcher', code: 'ZSOXFSQ', platform: 'PC' },
        { id: 'sa58', name: 'Mega Punch', code: 'IAVENJQ', platform: 'PC' },
        { id: 'sa59', name: 'Super Jump', code: 'LFGMHAL', platform: 'PC' },
        { id: 'sa60', name: 'Super Speed', code: 'SPEEDITUP', platform: 'PC' },
        { id: 'sa61', name: 'Slow Motion', code: 'SLOWITDOWN', platform: 'PC' },
      ]
    }
  ];

  const gta3Categories = [
    {
      id: 'gta3-player',
      name: 'Player Cheats',
      cheats: [
        { id: 'gta3-1', name: 'Full Health', code: 'GESUNDHEIT', platform: 'PC' },
        { id: 'gta3-1p', name: 'Full Health', code: 'R2, R2, L1, R1, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'gta3-1x', name: 'Full Health', code: 'RT, RT, LB, RB, LEFT, DOWN, RIGHT, UP', platform: 'XBOX' },
        { id: 'gta3-2', name: 'Full Armor', code: 'TORTOISE', platform: 'PC' },
        { id: 'gta3-2p', name: 'Full Armor', code: 'R2, R2, L1, L2, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'gta3-2x', name: 'Full Armor', code: 'RT, RT, LB, LT, LEFT, DOWN, RIGHT, UP', platform: 'XBOX' },
        { id: 'gta3-3', name: 'Money ($250,000)', code: 'IFIWEREARICHMAN', platform: 'PC' },
        { id: 'gta3-3p', name: 'Money ($250,000)', code: 'R2, R2, L1, L1, LEFT, DOWN, RIGHT, UP, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'gta3-3x', name: 'Money ($250,000)', code: 'RT, RT, LB, LB, LEFT, DOWN, RIGHT, UP, LEFT, DOWN, RIGHT, UP', platform: 'XBOX' },
        { id: 'gta3-4', name: 'All Weapons', code: 'GUNSGUNSGUNS', platform: 'PC' },
        { id: 'gta3-4p', name: 'All Weapons', code: 'R2, R2, L1, R2, LEFT, DOWN, RIGHT, UP, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'gta3-4x', name: 'All Weapons', code: 'RT, RT, LB, RT, LEFT, DOWN, RIGHT, UP, LEFT, DOWN, RIGHT, UP', platform: 'XBOX' },
        { id: 'gta3-5', name: 'Infinite Ammo', code: 'NOFINISHLINE', platform: 'PC' },
      ]
    },
    {
      id: 'gta3-police',
      name: 'Police Cheats',
      cheats: [
        { id: 'gta3-6', name: 'Lower Wanted Level', code: 'NOPOLICEPLEASE', platform: 'PC' },
        { id: 'gta3-6p', name: 'Lower Wanted Level', code: 'R2, R2, L1, R2, UP, DOWN, UP, DOWN', platform: 'PLAYSTATION' },
        { id: 'gta3-6x', name: 'Lower Wanted Level', code: 'RT, RT, LB, RT, UP, DOWN, UP, DOWN', platform: 'XBOX' },
        { id: 'gta3-7', name: 'Increase Wanted Level', code: 'MOREPOLICEPLEASE', platform: 'PC' },
        { id: 'gta3-7p', name: 'Increase Wanted Level', code: 'R2, R2, L1, R2, LEFT, RIGHT, LEFT, RIGHT', platform: 'PLAYSTATION' },
        { id: 'gta3-7x', name: 'Increase Wanted Level', code: 'RT, RT, LB, RT, LEFT, RIGHT, LEFT, RIGHT', platform: 'XBOX' },
      ]
    },
    {
      id: 'gta3-vehicles',
      name: 'Vehicle Cheats',
      cheats: [
        { id: 'gta3-8', name: 'Spawn Rhino Tank', code: 'GIVEUSATANK', platform: 'PC' },
        { id: 'gta3-8p', name: 'Rhino Tank', code: 'CIRCLE, CIRCLE, CIRCLE, CIRCLE, CIRCLE, CIRCLE, R1, L2, L1, TRIANGLE, CIRCLE, TRIANGLE', platform: 'PLAYSTATION' },
        { id: 'gta3-8x', name: 'Rhino Tank', code: 'B, B, B, B, B, B, RB, LT, LB, Y, B, Y', platform: 'XBOX' },
        { id: 'gta3-9', name: 'Better Car Handling', code: 'CORNERSLIKEMAD', platform: 'PC' },
        { id: 'gta3-10', name: 'Invisible Cars', code: 'ANICESETOFWHEELS', platform: 'PC' },
        { id: 'gta3-11', name: 'Flying Cars', code: 'CHITTYCHITTYBB', platform: 'PC' },
        { id: 'gta3-12', name: 'Destroy All Cars', code: 'BANGBANGBANG', platform: 'PC' },
      ]
    },
    {
      id: 'gta3-weather',
      name: 'Weather Cheats',
      cheats: [
        { id: 'gta3-13', name: 'Clear Weather', code: 'SKINCANCERFORME', platform: 'PC' },
        { id: 'gta3-14', name: 'Cloudy Weather', code: 'ILIKESCOTLAND', platform: 'PC' },
        { id: 'gta3-15', name: 'Rainy Weather', code: 'ILOVESCOTLAND', platform: 'PC' },
        { id: 'gta3-16', name: 'Foggy Weather', code: 'PEASOUP', platform: 'PC' },
      ]
    },
    {
      id: 'gta3-pedestrians',
      name: 'Pedestrian Cheats',
      cheats: [
        { id: 'gta3-17', name: 'Everyone Attacks You', code: 'ITSALLGOINGMAAAD', platform: 'PC' },
        { id: 'gta3-18', name: 'Pedestrians Fight Each Other', code: 'WEAPONSFORALL', platform: 'PC' },
        { id: 'gta3-19', name: 'Crazy Pedestrians', code: 'NOBODYLIKESME', platform: 'PC' },
      ]
    },
    {
      id: 'gta3-gameplay',
      name: 'Gameplay Cheats',
      cheats: [
        { id: 'gta3-20', name: 'Fast Time', code: 'TIMEFLIESWHENYOU', platform: 'PC' },
        { id: 'gta3-21', name: 'Slow Time', code: 'MADWEATHER', platform: 'PC' },
        { id: 'gta3-22', name: 'Fast Game Speed', code: 'BOOOOORING', platform: 'PC' },
        { id: 'gta3-23', name: 'Slow Motion', code: 'SLOWITDOWN', platform: 'PC' },
      ]
    }
  ];

  const gtaLCSCategories = [
    {
      id: 'lcs-player',
      name: 'Player Cheats',
      cheats: [
        { id: 'lcs-1', name: 'Full Health', code: 'L1, R1, CROSS, L1, R1, SQUARE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-2', name: 'Full Armor', code: 'L1, R1, CIRCLE, L1, R1, CROSS, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-3', name: '$250,000 Money', code: 'L1, R1, TRIANGLE, L1, R1, CIRCLE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-4', name: 'Increase Wanted Level', code: 'L1, R1, SQUARE, L1, R1, TRIANGLE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-5', name: 'Never Wanted', code: 'L1, L1, TRIANGLE, R1, R1, CROSS, SQUARE, CIRCLE', platform: 'PLAYSTATION' },
        { id: 'lcs-6', name: 'Commit Suicide', code: 'L1, DOWN, LEFT, R1, CROSS, CIRCLE, UP, TRIANGLE', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'lcs-weapons',
      name: 'Weapons Cheats',
      cheats: [
        { id: 'lcs-7', name: 'Weapon Set 1', code: 'UP, SQUARE, SQUARE, DOWN, LEFT, SQUARE, SQUARE, RIGHT', platform: 'PLAYSTATION' },
        { id: 'lcs-8', name: 'Weapon Set 2', code: 'UP, CIRCLE, CIRCLE, DOWN, LEFT, CIRCLE, CIRCLE, RIGHT', platform: 'PLAYSTATION' },
        { id: 'lcs-9', name: 'Weapon Set 3', code: 'UP, CROSS, CROSS, DOWN, LEFT, CROSS, CROSS, RIGHT', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'lcs-vehicles',
      name: 'Vehicle Cheats',
      cheats: [
        { id: 'lcs-10', name: 'Spawn Rhino Tank', code: 'L1, L1, LEFT, L1, L1, RIGHT, TRIANGLE, CIRCLE', platform: 'PLAYSTATION' },
        { id: 'lcs-11', name: 'Perfect Handling', code: 'L1, UP, LEFT, R1, TRIANGLE, CIRCLE, DOWN, CROSS', platform: 'PLAYSTATION' },
        { id: 'lcs-12', name: 'Cars Drive On Water', code: 'CIRCLE, CROSS, DOWN, CIRCLE, CROSS, UP, L1, L1', platform: 'PLAYSTATION' },
        { id: 'lcs-13', name: 'Destroy All Cars', code: 'L1, L1, LEFT, L1, L1, RIGHT, CROSS, SQUARE', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'lcs-weather',
      name: 'Weather Cheats',
      cheats: [
        { id: 'lcs-14', name: 'Clear Weather', code: 'UP, DOWN, CIRCLE, UP, DOWN, SQUARE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-15', name: 'Overcast Weather', code: 'UP, DOWN, CROSS, UP, DOWN, TRIANGLE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-16', name: 'Rainy Weather', code: 'UP, DOWN, SQUARE, UP, DOWN, CIRCLE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-17', name: 'Foggy Weather', code: 'UP, DOWN, TRIANGLE, UP, DOWN, CROSS, L1, R1', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'lcs-fun',
      name: 'Fun Cheats',
      cheats: [
        { id: 'lcs-18', name: 'People Follow You', code: 'DOWN, DOWN, DOWN, TRIANGLE, TRIANGLE, CIRCLE, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-19', name: 'Peds Attack You', code: 'L1, L1, R1, L1, L1, R1, UP, TRIANGLE', platform: 'PLAYSTATION' },
        { id: 'lcs-20', name: 'Peds Have Weapons', code: 'R1, R1, L1, R1, R1, L1, RIGHT, CIRCLE', platform: 'PLAYSTATION' },
        { id: 'lcs-21', name: 'Big Head Mode', code: 'DOWN, DOWN, DOWN, CIRCLE, CIRCLE, CROSS, L1, R1', platform: 'PLAYSTATION' },
        { id: 'lcs-22', name: 'Random Pedestrian Outfits', code: 'L1, L1, LEFT, L1, L1, RIGHT, SQUARE, TRIANGLE', platform: 'PLAYSTATION' },
      ]
    }
  ];

  const gtaVCSCategories = [
    {
      id: 'vcs-player',
      name: 'Health & Armor',
      cheats: [
        { id: 'vcs-1', name: 'Full Health', code: 'UP, DOWN, LEFT, RIGHT, CIRCLE, CIRCLE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-2', name: 'Full Armor', code: 'UP, DOWN, LEFT, RIGHT, SQUARE, SQUARE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-3', name: 'Money', code: 'UP, DOWN, LEFT, RIGHT, TRIANGLE, TRIANGLE, L, R', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'vcs-weapons',
      name: 'Weapons',
      cheats: [
        { id: 'vcs-4', name: 'Weapon Set 1', code: 'LEFT, RIGHT, UP, DOWN, SQUARE, SQUARE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-5', name: 'Weapon Set 2', code: 'LEFT, RIGHT, UP, DOWN, CIRCLE, CIRCLE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-6', name: 'Weapon Set 3', code: 'LEFT, RIGHT, UP, DOWN, CROSS, CROSS, L, R', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'vcs-police',
      name: 'Wanted Level',
      cheats: [
        { id: 'vcs-7', name: 'Increase Wanted Level', code: 'UP, RIGHT, TRIANGLE, TRIANGLE, RIGHT, DOWN, CIRCLE, CROSS', platform: 'PLAYSTATION' },
        { id: 'vcs-8', name: 'Remove Wanted Level', code: 'UP, LEFT, SQUARE, SQUARE, LEFT, RIGHT, CROSS, CIRCLE', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'vcs-vehicles',
      name: 'Vehicles',
      cheats: [
        { id: 'vcs-9', name: 'Rhino Tank', code: 'UP, UP, DOWN, DOWN, LEFT, RIGHT, LEFT, RIGHT', platform: 'PLAYSTATION' },
        { id: 'vcs-10', name: 'PCJ-600 Bike', code: 'LEFT, RIGHT, LEFT, RIGHT, CIRCLE, CROSS, CIRCLE, CROSS', platform: 'PLAYSTATION' },
        { id: 'vcs-11', name: 'Destroy All Cars', code: 'L, R, L, R, LEFT, DOWN, RIGHT, UP', platform: 'PLAYSTATION' },
        { id: 'vcs-12', name: 'Better Handling', code: 'SQUARE, SQUARE, SQUARE, R, L, CIRCLE, CIRCLE, CROSS', platform: 'PLAYSTATION' },
      ]
    },
    {
      id: 'vcs-weather',
      name: 'Weather',
      cheats: [
        { id: 'vcs-13', name: 'Sunny', code: 'UP, DOWN, CIRCLE, UP, DOWN, SQUARE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-14', name: 'Rainy', code: 'UP, DOWN, SQUARE, UP, DOWN, CIRCLE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-15', name: 'Cloudy', code: 'UP, DOWN, CROSS, UP, DOWN, TRIANGLE, L, R', platform: 'PLAYSTATION' },
        { id: 'vcs-16', name: 'Foggy', code: 'UP, DOWN, TRIANGLE, UP, DOWN, CROSS, L, R', platform: 'PLAYSTATION' },
      ]
    }
  ];

  const copyCheat = async (cheat: Cheat, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(cheat.code);
      setCopiedId(cheat.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const isFavorite = (cheatId: string) => favorites.includes(cheatId);
  const toggleCheatFavorite = (cheatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(cheatId);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F5F6FA] pb-12 relative flex flex-col">
      {/* Toast Notification */}
      <AnimatePresence>
        {copiedId && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 30, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4"
          >
            <div className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-2 font-medium">
              <div className="bg-green-500 rounded-full p-1">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span>Cheat Code Copied</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="relative h-[280px] w-full shrink-0">
        <img src={game.coverUrl} alt={game.name} className="w-full h-full object-cover rounded-b-[40px] shadow-sm" />
        
        {/* Top Nav */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 pt-safe">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition shadow-sm border border-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="flex-1 px-5 pt-5 pb-8 space-y-8">
        
        {/* Game Title Info */}
        <div className="flex flex-col items-center text-center w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-title text-3xl font-bold text-[#111827] leading-tight"
          >
            {game.name}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#16A34A] text-[13px] font-medium tracking-widest mt-1.5 uppercase"
          >
            ROCKSTAR GAMES
          </motion.p>
        </div>
        
        {/* Game Stats */}
        <section>
          <h2 className="font-title text-xl font-bold text-gray-900 mb-4 px-1">Game Stats</h2>
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-[20px] p-4 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3 shrink-0">
                  <stat.icon className="w-4 h-4" />
                </div>
                <p className="text-gray-500 text-[12px] font-medium mb-1">{stat.label}</p>
                <p className="text-gray-900 font-bold text-[20px] leading-tight">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Minimum Requirements */}
        <section>
          <h2 className="font-title text-xl font-bold text-gray-900 mb-4 px-1">Minimum Requirements</h2>
          <div className="grid grid-cols-2 gap-3">
            {requirements.map((req, i) => (
              <div key={i} className="bg-white rounded-[20px] p-4 flex flex-col items-center justify-center shadow-sm border border-gray-100 text-center">
                <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-3 shrink-0">
                  <req.icon className="w-5 h-5" />
                </div>
                <p className="text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-1">{req.label}</p>
                <p className="text-gray-900 font-bold text-sm whitespace-pre-line leading-snug">{req.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cheats Section */}
        <section className="space-y-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="w-full bg-white border border-gray-200 text-gray-900 rounded-[20px] py-4 pl-12 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 text-[15px] font-medium"
              placeholder="Search Cheat Codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Platform Tabs */}
          <div className="flex bg-white rounded-full p-1.5 shadow-sm border border-gray-100">
            {platforms.map(platform => (
              <button
                key={platform}
                onClick={() => setActivePlatform(platform)}
                className={cn(
                  "font-title flex-1 py-2.5 rounded-full text-[13px] font-bold transition-all",
                  activePlatform === platform 
                    ? "bg-gradient-to-r from-[#3B2FA5] to-[#2563EB] text-white shadow-md" 
                    : "text-gray-500 hover:text-gray-900"
                )}
              >
                {platform}
              </button>
            ))}
          </div>

          {/* Cheat Categories */}
          <div className="space-y-8">
            {(game.id === 'gta-iv' ? gtaIVCategories : game.id === 'gta-vc' ? gtaVCCategories : game.id === 'gta-sa' ? gtaSACategories : game.id === 'gta-iii' ? gta3Categories : game.id === 'gta-lcs' ? gtaLCSCategories : game.id === 'gta-vcs' ? gtaVCSCategories : allMockCategories).map(category => {
              // Filter cheats based on search and active platform
              const filteredCheats = category.cheats.filter(c => 
                (c.platform === activePlatform || c.platform === 'All') &&
                (c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                 c.code.toLowerCase().includes(searchQuery.toLowerCase()))
              );

              if (filteredCheats.length === 0) return null;

              return (
                <div key={category.id} className="space-y-4">
                  <h3 className="font-title text-lg font-bold text-gray-900 px-1">{category.name}</h3>
                  <div className="space-y-3">
                    {filteredCheats.map(cheat => {
                      const isFav = isFavorite(cheat.id);
                      return (
                        <div 
                          key={cheat.id}
                          onClick={(e) => copyCheat(cheat, e)}
                          className="bg-white rounded-[20px] p-4 flex items-center justify-between shadow-sm border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform"
                        >
                          <div className="flex-1 pr-4">
                            <h4 className="font-title text-[16px] font-bold text-[#111827] mb-1">{cheat.name}</h4>
                            <p className="text-[14px] font-mono font-semibold text-[#16A34A] uppercase tracking-wide">
                              {cheat.code}
                            </p>
                          </div>
                          <button 
                            onClick={(e) => toggleCheatFavorite(cheat.id, e)}
                            className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0"
                          >
                            <Heart className={cn("w-6 h-6", isFav ? "fill-red-500 text-red-500" : "text-gray-300")} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
