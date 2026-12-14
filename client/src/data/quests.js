export const INITIAL_QUESTS = [
  // FORGOTTEN VILLAGE
  {
    id: 'quest_village_clean_room',
    regionId: 'forgotten_village',
    name: 'Clean Your Room',
    description:
      'Banish the chaos from your personal sanctuary. Clear floor clutter, make the bed, and restore peace to the Forgotten Village.',
    expectedOutcome: 'The room is visibly tidier, floor clutter is removed, and surfaces/bed are neat.',
    difficulty: 'Medium',
    timeLimitMinutes: 25,
    xpReward: 100,
    coinReward: 20,
    objectives: [
      'Capture a BEFORE photo of your cluttered room',
      'Pick up items off the floor and straighten the bed',
      'Capture an AFTER photo from the same angle',
    ],
  },
  {
    id: 'quest_village_organize_desk',
    regionId: 'forgotten_village',
    name: 'Organize Your Desk',
    description:
      'Clear stray papers, align your tools, and reclaim your command table from the creeping fog of clutter.',
    expectedOutcome: 'The desk surface is clear, items are neatly arranged, and trash/clutter is gone.',
    difficulty: 'Easy',
    timeLimitMinutes: 15,
    xpReward: 50,
    coinReward: 10,
    objectives: [
      'Capture a BEFORE photo of your messy desk',
      'Sort papers, cables, and stationery neatly',
      'Capture an AFTER photo showing the clean workspace',
    ],
  },
  {
    id: 'quest_village_arrange_wardrobe',
    regionId: 'forgotten_village',
    name: 'Arrange Your Wardrobe',
    description:
      'Fold scattered garments and hang cloaks in order to restore the village weaver’s workshop.',
    expectedOutcome: 'Clothes are folded or hung neatly inside the wardrobe or closet.',
    difficulty: 'Medium',
    timeLimitMinutes: 20,
    xpReward: 100,
    coinReward: 20,
    objectives: [
      'Capture a BEFORE photo of the disorganized wardrobe/clothes',
      'Fold, hang, and group garments neatly',
      'Capture an AFTER photo of the organized wardrobe',
    ],
  },

  // ENCHANTED FOREST
  {
    id: 'quest_forest_water_plants',
    regionId: 'enchanted_forest',
    name: 'Water Your Plants',
    description:
      'Nourish the thirsty flora of your home with fresh water so the Enchanted Forest may breathe again.',
    expectedOutcome: 'Plants are freshly watered (moist soil/watered appearance or watering can in use).',
    difficulty: 'Easy',
    timeLimitMinutes: 10,
    xpReward: 50,
    coinReward: 10,
    objectives: [
      'Capture a BEFORE photo of your dry plants/soil',
      'Water each plant carefully and wipe any spills',
      'Capture an AFTER photo of the nourished plants',
    ],
  },
  {
    id: 'quest_forest_remove_weeds',
    regionId: 'enchanted_forest',
    name: 'Remove Weeds',
    description:
      'Uproot invasive thorns and dead leaves choking the sacred soil.',
    expectedOutcome: 'Weeds or dead foliage are visibly removed from the pot, planter, or garden patch.',
    difficulty: 'Medium',
    timeLimitMinutes: 20,
    xpReward: 100,
    coinReward: 20,
    objectives: [
      'Capture a BEFORE photo showing weeds or dead leaves',
      'Pull weeds and clear dead debris from the soil',
      'Capture an AFTER photo of the cleared soil and plants',
    ],
  },
  {
    id: 'quest_forest_clean_garden',
    regionId: 'enchanted_forest',
    name: 'Clean Your Garden',
    description:
      'Sweep fallen leaves, arrange planters, and restore harmony to your outdoor or balcony grove.',
    expectedOutcome: 'The garden/balcony area is swept, tidy, and free of stray debris.',
    difficulty: 'Hard',
    timeLimitMinutes: 35,
    xpReward: 150,
    coinReward: 30,
    objectives: [
      'Capture a BEFORE photo of the untidy garden or balcony',
      'Sweep debris, arrange pots, and tidy tools',
      'Capture an AFTER photo of the restored sanctuary',
    ],
  },

  // CRYSTAL RIVER
  {
    id: 'quest_river_wash_dishes',
    regionId: 'crystal_river',
    name: 'Wash the Dishes',
    description:
      'Cleanse the mountain of unwashed vessels blocking the Crystal River’s sacred spring.',
    expectedOutcome: 'Dirty dishes in the sink are washed and cleared/placed on a drying rack.',
    difficulty: 'Easy',
    timeLimitMinutes: 15,
    xpReward: 50,
    coinReward: 10,
    objectives: [
      'Capture a BEFORE photo of the dirty dishes in the sink',
      'Wash, rinse, and rack or dry all dishes',
      'Capture an AFTER photo of the clean sink',
    ],
  },
  {
    id: 'quest_river_kitchen_counter',
    regionId: 'crystal_river',
    name: 'Clean the Kitchen Counter',
    description:
      'Wipe away spills, crumbs, and stray utensils to let the riverbanks sparkle once more.',
    expectedOutcome: 'The kitchen counter is wiped clean, dry, and free of clutter.',
    difficulty: 'Easy',
    timeLimitMinutes: 15,
    xpReward: 50,
    coinReward: 10,
    objectives: [
      'Capture a BEFORE photo of the cluttered kitchen counter',
      'Clear items, scrub surfaces, and wipe dry',
      'Capture an AFTER photo of the gleaming counter',
    ],
  },
  {
    id: 'quest_river_organize_fridge',
    regionId: 'crystal_river',
    name: 'Organize the Refrigerator',
    description:
      'Banish expired relics and align provisions neatly inside the Frost Vault.',
    expectedOutcome: 'Refrigerator shelves are organized, clean, and items are neatly grouped.',
    difficulty: 'Medium',
    timeLimitMinutes: 25,
    xpReward: 100,
    coinReward: 20,
    objectives: [
      'Capture a BEFORE photo of the open refrigerator',
      'Discard expired items, wipe shelves, and group food neatly',
      'Capture an AFTER photo of the organized refrigerator',
    ],
  },

  // ANCIENT LIBRARY
  {
    id: 'quest_library_organize_books',
    regionId: 'ancient_library',
    name: 'Organize Your Books',
    description:
      'Return scattered tomes to their rightful shelves and restore order to the Ancient Library.',
    expectedOutcome: 'Books are stacked or shelved upright and neatly aligned.',
    difficulty: 'Easy',
    timeLimitMinutes: 15,
    xpReward: 50,
    coinReward: 10,
    objectives: [
      'Capture a BEFORE photo of the scattered books or shelf',
      'Sort and align books neatly on the shelf or stack',
      'Capture an AFTER photo of the organized collection',
    ],
  },
  {
    id: 'quest_library_study_table',
    regionId: 'ancient_library',
    name: 'Clean Your Study Table',
    description:
      'Prepare the Scholar’s Altar by clearing distractions and setting up your study materials.',
    expectedOutcome: 'Study table is clean with only neat study essentials arranged.',
    difficulty: 'Easy',
    timeLimitMinutes: 15,
    xpReward: 50,
    coinReward: 10,
    objectives: [
      'Capture a BEFORE photo of your study table',
      'Clear clutter and arrange notebooks/laptop neatly',
      'Capture an AFTER photo of the ready study station',
    ],
  },
  {
    id: 'quest_library_study_session',
    regionId: 'ancient_library',
    name: 'Complete a Study Session',
    description:
      'Channel uninterrupted focus for a deep study session and record tangible notes or completed work.',
    expectedOutcome: 'After photo shows completed handwritten notes, solved pages, or study progress.',
    difficulty: 'Medium',
    timeLimitMinutes: 30,
    xpReward: 100,
    coinReward: 20,
    objectives: [
      'Capture a BEFORE photo of your blank page or starting material',
      'Study with full focus until the session is complete',
      'Capture an AFTER photo showing your completed notes or work',
    ],
  },

  // SHADOW CASTLE
  {
    id: 'quest_castle_workout',
    regionId: 'shadow_castle',
    name: 'Complete a 30-Minute Workout',
    description:
      'Forge your body in the Temple of Strength to weaken the Shadow Castle’s dark barrier.',
    expectedOutcome: 'After photo shows workout gear/mat in use, fitness tracker summary, or post-workout setup.',
    difficulty: 'Hard',
    timeLimitMinutes: 35,
    xpReward: 150,
    coinReward: 30,
    objectives: [
      'Capture a BEFORE photo of your workout space or starting timer',
      'Complete 30 minutes of exercise',
      'Capture an AFTER photo showing your post-workout summary or space',
    ],
  },
  {
    id: 'quest_castle_clean_house',
    regionId: 'shadow_castle',
    name: 'Clean the Entire House',
    description:
      'A grand campaign against The Procrastination! Sweep, tidy, and purify multiple living areas.',
    expectedOutcome: 'Living area appears thoroughly cleaned, swept, and organized.',
    difficulty: 'Hard',
    timeLimitMinutes: 60,
    xpReward: 150,
    coinReward: 30,
    objectives: [
      'Capture a BEFORE photo of the main living space',
      'Tidy, vacuum/sweep, and clear surfaces across the home',
      'Capture an AFTER photo of the transformed living space',
    ],
  },
  {
    id: 'quest_castle_custom_challenge',
    regionId: 'shadow_castle',
    name: 'Complete a Custom Challenge',
    description:
      'Take on a formidable personal task you have been putting off and conquer it once and for all.',
    expectedOutcome: 'Clear visible evidence that the chosen personal challenge has been completed.',
    difficulty: 'Hard',
    timeLimitMinutes: 45,
    xpReward: 150,
    coinReward: 30,
    objectives: [
      'Capture a BEFORE photo of your chosen challenge',
      'Execute the task with determination',
      'Capture an AFTER photo proving completion',
    ],
  },
];
