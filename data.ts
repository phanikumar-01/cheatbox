import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: '1',
    title: 'Doom Eternal',
    year: 2020,
    genre: 'FPS',
    rating: 4.8,
    tags: ['Action', 'Demons', 'Gore'],
    coverImage: 'https://picsum.photos/400/600?random=1',
    cheats: [
      { code: 'IDDQD', description: 'Classic god mode reference (Doesn\'t actually work in Eternal without mods, but included for legacy)', effect: 'Invulnerability' },
      { code: 'ALLRUNES', description: 'Unlocks all runes', effect: 'Unlock Runes' },
      { code: 'IDKFA', description: 'All weapons and mastery', effect: 'Full Arsenal' }
    ],
    secrets: [
      { title: 'Daisy the Rabbit', description: 'Find the hidden cage of Doomguy\'s pet rabbit in the fortress.' },
      { title: 'Classic Doom PC', description: 'Locate the old PC in the Fortress of Doom to play the original Doom.' }
    ],
    locations: [
      { name: 'Fortress of Doom', description: 'The hub area containing many unlockables.' },
      { name: 'Slayer Gate 1', description: 'Located in the Exultia level, behind the purple door.' }
    ]
  },
  {
    id: '2',
    title: 'The Witcher 3: Wild Hunt',
    year: 2015,
    genre: 'RPG',
    rating: 4.9,
    tags: ['Open World', 'Story', 'Magic'],
    coverImage: 'https://picsum.photos/400/600?random=2',
    cheats: [
      { code: 'god', description: 'Enables invincibility.', effect: 'God Mode' },
      { code: 'healme', description: 'Restores full health.', effect: 'Heal' },
      { code: 'addmoney(1000)', description: 'Adds 1000 crowns to inventory.', effect: 'Add Gold' }
    ],
    secrets: [
      { title: 'Ghost Ship', description: 'A ghostly ship appears near the Skellige isles at specific times.' },
      { title: 'Tyrion Lannister Easter Egg', description: 'Find a dead dwarf resembling Tyrion in a sky cell.' }
    ],
    locations: [
      { name: 'Kaer Morhen', description: 'The witcher stronghold hidden in the mountains.' },
      { name: 'Isle of Mists', description: 'A magical location critical to the story.' }
    ]
  },
  {
    id: '3',
    title: 'Cyberpunk 2077',
    year: 2020,
    genre: 'RPG',
    rating: 4.0,
    tags: ['Sci-Fi', 'Open World', 'Future'],
    coverImage: 'https://picsum.photos/400/600?random=3',
    cheats: [
      { code: 'Game.AddToInventory("Items.money", 1000)', description: 'Adds eurodollars.', effect: 'Add Money' },
      { code: 'Game.InfiniteAmmo()', description: 'Never run out of bullets.', effect: 'Infinite Ammo' }
    ],
    secrets: [
      { title: 'Developers Room', description: 'A hidden room in the Kabuki market with photos of the dev team.' },
      { title: 'Mortal Kombat Scorpion', description: 'Get a statue for your apartment.' }
    ],
    locations: [
      { name: 'Afterlife Bar', description: 'The legendary fixer club.' },
      { name: 'Arasaka Tower', description: 'The corporate headquarters dominating the skyline.' }
    ]
  },
  {
    id: '4',
    title: 'Grand Theft Auto V',
    year: 2013,
    genre: 'Action',
    rating: 4.9,
    tags: ['Open World', 'Crime', 'Driving'],
    coverImage: 'https://picsum.photos/400/600?random=4',
    cheats: [
      { code: 'PAINKILLER', description: 'Become invincible for 5 minutes.', effect: 'Invincibility' },
      { code: 'TURTLE', description: 'Max health and armor.', effect: 'Max Health/Armor' },
      { code: 'CATCHME', description: 'Run faster.', effect: 'Fast Run' }
    ],
    secrets: [
      { title: 'Mount Chiliad Mystery', description: 'The mural on the mountain hints at UFOs.' },
      { title: 'Underwater UFO', description: 'A crashed UFO located deep under the ocean north of the map.' }
    ],
    locations: [
      { name: 'Fort Zancudo', description: 'Heavily guarded military base.' },
      { name: 'The Altruist Camp', description: 'A cultist camp in the mountains.' }
    ]
  },
  {
    id: '5',
    title: 'The Elder Scrolls V: Skyrim',
    year: 2011,
    genre: 'RPG',
    rating: 4.8,
    tags: ['Fantasy', 'Dragons', 'Open World'],
    coverImage: 'https://picsum.photos/400/600?random=5',
    cheats: [
      { code: 'tgm', description: 'Toggle God Mode.', effect: 'God Mode' },
      { code: 'tcl', description: 'Toggle collision (noclip).', effect: 'No Clip' },
      { code: 'player.additem f 1000', description: 'Adds 1000 gold.', effect: 'Add Gold' }
    ],
    secrets: [
      { title: 'Headless Horseman', description: 'Can be seen riding the roads at night.' },
      { title: 'Notched Pickaxe', description: 'A unique item found at the very top of the Throat of the World.' }
    ],
    locations: [
      { name: 'Blackreach', description: 'Massive underground cavern with glowing mushrooms.' },
      { name: 'High Hrothgar', description: 'Monastery on the highest mountain.' }
    ]
  },
  {
    id: '6',
    title: 'Half-Life 2',
    year: 2004,
    genre: 'FPS',
    rating: 4.9,
    tags: ['Sci-Fi', 'Classic', 'Physics'],
    coverImage: 'https://picsum.photos/400/600?random=6',
    cheats: [
      { code: 'sv_cheats 1', description: 'Must be entered first to enable others.', effect: 'Enable Cheats' },
      { code: 'god', description: 'Invulnerability.', effect: 'God Mode' },
      { code: 'impulse 101', description: 'All weapons and ammo.', effect: 'Full Gear' }
    ],
    secrets: [
      { title: 'G-Man Sightings', description: 'G-Man can be seen observing the player in multiple levels.' },
      { title: 'The All-Knowing Vortigaunt', description: 'A hidden Vortigaunt in the canal levels.' }
    ],
    locations: [
      { name: 'Ravenholm', description: 'We don\'t go there.' },
      { name: 'Nova Prospekt', description: 'A former high-security prison.' }
    ]
  },
  {
    id: '7',
    title: 'Portal 2',
    year: 2011,
    genre: 'Puzzle',
    rating: 5.0,
    tags: ['Sci-Fi', 'Comedy', 'Co-op'],
    coverImage: 'https://picsum.photos/400/600?random=7',
    cheats: [
      { code: 'sv_cheats 1', description: 'Enable developer console cheats.', effect: 'Enable Cheats' },
      { code: 'noclip', description: 'Fly through walls.', effect: 'No Clip' },
      { code: 'god', description: 'Cannot die from turrets or toxic water.', effect: 'Invincible' }
    ],
    secrets: [
      { title: 'Ratman Dens', description: 'Hidden areas with scribblings from Doug Rattmann.' },
      { title: 'Singing Turrets', description: 'A hidden quartet of turrets near the redemption line.' }
    ],
    locations: [
      { name: 'Old Aperture', description: 'The 1950s era test chambers deep underground.' },
      { name: 'The Moon', description: 'The final portal surface.' }
    ]
  },
  {
    id: '8',
    title: 'Red Dead Redemption 2',
    year: 2018,
    genre: 'Action',
    rating: 4.9,
    tags: ['Western', 'Open World', 'Story'],
    coverImage: 'https://picsum.photos/400/600?random=8',
    cheats: [
      { code: 'Abundance is the dullest desire', description: 'Grants infinite ammo.', effect: 'Infinite Ammo' },
      { code: 'Greed is American Virtue', description: 'Adds heavy weapons to inventory.', effect: 'Heavy Weapons' }
    ],
    secrets: [
      { title: 'Vampire in Saint Denis', description: 'A vampire can be found in an alleyway at midnight after finding 5 writings.' },
      { title: 'Ghost Train', description: 'A phantom train appears near Lemoyne.' }
    ],
    locations: [
      { name: 'Guarma', description: 'Tropical island chapter location.' },
      { name: 'Mount Shann', description: 'Location of a giant skeleton mystery.' }
    ]
  },
  {
    id: '9',
    title: 'Hades',
    year: 2020,
    genre: 'Roguelike',
    rating: 4.9,
    tags: ['Indie', 'Mythology', 'Action'],
    coverImage: 'https://picsum.photos/400/600?random=9',
    cheats: [
      { code: 'N/A', description: 'Hades has no built-in cheat codes. Use God Mode in settings.', effect: 'God Mode (Option)' }
    ],
    secrets: [
      { title: 'Hidden Aspects', description: 'Unlock hidden weapon aspects like Aspect of Arthur.' },
      { title: 'Secret Romance', description: 'Romance options with Dusa, Thanatos, and Megaera.' }
    ],
    locations: [
      { name: 'Chaos Realm', description: 'Enter a Chaos Gate to visit this void.' },
      { name: 'Greece', description: 'The surface world, attainable after defeating the final boss.' }
    ]
  },
  {
    id: '10',
    title: 'Elden Ring',
    year: 2022,
    genre: 'RPG',
    rating: 4.9,
    tags: ['Fantasy', 'Open World', 'Difficult'],
    coverImage: 'https://picsum.photos/400/600?random=10',
    cheats: [
      { code: 'N/A', description: 'No official cheats. Mods required for cheats.', effect: 'None' }
    ],
    secrets: [
      { title: 'Jarburg', description: 'A peaceful village of living jars.' },
      { title: 'Placidusax\'s Arena', description: 'A hidden boss arena outside of time.' }
    ],
    locations: [
      { name: 'Crumbling Farum Azula', description: 'A city suspended in the sky.' },
      { name: 'Mohgwyn Palace', description: 'Hidden underground area accessible via portal or medallion.' }
    ]
  }
];