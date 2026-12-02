// words.js — the Word Market word list and letter economy.
// Every word here is a common English word, hand-picked for this game.
// Racks are always dealt so at least one of these words can be built.
'use strict';

// Letter values: common letters are cheap, rare letters pay big.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8,
  K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1,
  U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// How much a letter costs in the market, and what selling it back pays.
export function marketPrice(letter) {
  return LETTER_VALUES[letter] * 3 + 4;
}
export function sellPrice(letter) {
  return LETTER_VALUES[letter] * 2 + 1;
}

export const WORD_LIST = [
  // 3 letters
  'ACT', 'AGE', 'AIR', 'ALL', 'AND', 'ANT', 'APE', 'APP', 'ARC', 'ARM',
  'ART', 'ASH', 'ASK', 'BAD', 'BAG', 'BAR', 'BAT', 'BAY', 'BED', 'BEE',
  'BET', 'BIG', 'BIN', 'BIT', 'BOW', 'BOX', 'BOY', 'BUD', 'BUG', 'BUS',
  'BUT', 'CAN', 'CAP', 'CAR', 'CAT', 'COD', 'COG', 'COP', 'COW', 'CRY',
  'CUP', 'CUT', 'DAB', 'DAD', 'DAM', 'DAY', 'DEN', 'DEW', 'DID', 'DIE',
  'DIG', 'DIM', 'DIP', 'DOG', 'DOT', 'DRY', 'DUCK', 'DUE', 'EAR', 'EAT',
  'EGG', 'ELK', 'ELM', 'END', 'ERA', 'EVE', 'EYE', 'FAN', 'FAR', 'FAT',
  'FED', 'FEE', 'FEW', 'FIG', 'FIN', 'FIR', 'FIT', 'FIX', 'FLY', 'FOE',
  'FOG', 'FOR', 'FOX', 'FRY', 'FUN', 'GAP', 'GAS', 'GEM', 'GET', 'GIG',
  'GIN', 'GOD', 'GOT', 'GUM', 'GUN', 'GUT', 'GUY', 'GYM', 'HAM', 'HAS',
  'HAT', 'HAY', 'HEN', 'HER', 'HID', 'HIM', 'HIP', 'HIS', 'HIT', 'HOG',
  'HOP', 'HOT', 'HOW', 'HUB', 'HUE', 'HUG', 'HUM', 'HUT', 'ICE', 'ILL',
  'INK', 'INN', 'ION', 'JAM', 'JAR', 'JAW', 'JAY', 'JET', 'JOB', 'JOG',
  'JOY', 'JUG', 'JUMP', 'KEN', 'KEY', 'KID', 'KIN', 'KIT', 'LAB', 'LAD',
  'LAG', 'LAP', 'LAW', 'LAY', 'LEG', 'LET', 'LID', 'LIE', 'LIP', 'LIT',
  'LOG', 'LOT', 'LOW', 'MAD', 'MAN', 'MAP', 'MAR', 'MAT', 'MAY', 'MEN',
  'MET', 'MIX', 'MOB', 'MOM', 'MUD', 'MUG', 'NAP', 'NET', 'NEW', 'NIL',
  'NOD', 'NOR', 'NOT', 'NOW', 'NUT', 'OAK', 'OAR', 'ODD', 'OFF', 'OIL',
  'OLD', 'ONE', 'OPT', 'ORB', 'ORE', 'OUR', 'OUT', 'OWL', 'OWN', 'PAD',
  'PAL', 'PAN', 'PAR', 'PAT', 'PAW', 'PAY', 'PEA', 'PEN', 'PER', 'PET',
  'PIE', 'PIG', 'PIN', 'PIT', 'PLY', 'POD', 'POP', 'POT', 'POW', 'PRO',
  'PRY', 'PUB', 'PUN', 'PUP', 'PUT', 'RAG', 'RAM', 'RAN', 'RAP', 'RAT',
  'RAW', 'RAY', 'RED', 'RIB', 'RID', 'RIG', 'RIM', 'RIP', 'ROB', 'ROD',
  'ROT', 'ROW', 'RUB', 'RUG', 'RUN', 'RUT', 'SAD', 'SAP', 'SAT', 'SAW',
  'SAY', 'SEA', 'SEE', 'SET', 'SEW', 'SHE', 'SHY', 'SIR', 'SIT', 'SIX',
  'SKI', 'SKY', 'SLY', 'SOB', 'SOD', 'SON', 'SOW', 'SOY', 'SPA', 'SPY',
  'SUB', 'SUE', 'SUM', 'SUN', 'TAB', 'TAD', 'TAN', 'TAP', 'TAR', 'TEA',
  'TED', 'TEN', 'THE', 'TIE', 'TIN', 'TIP', 'TOE', 'TON', 'TOO', 'TOP',
  'TOW', 'TOY', 'TRY', 'TUB', 'TUG', 'TWO', 'USE', 'VAN', 'VAT', 'VET',
  'VIA', 'VOW', 'WAG', 'WAR', 'WAS', 'WAX', 'WAY', 'WEB', 'WED', 'WET',
  'WHO', 'WHY', 'WIN', 'WIT', 'WOE', 'WON', 'YAK', 'YAM', 'YAP', 'YAW',
  'YEN', 'YES', 'YET', 'YOU', 'ZAP', 'ZEN', 'ZIP', 'ZOO',
  // 4 letters
  'ABLE', 'ACID', 'AGED', 'AIDE', 'AIRS', 'ALSO', 'AMEN', 'ANTE', 'APES',
  'ARCH', 'AREA', 'ARMS', 'ARMY', 'ATOM', 'AUNT', 'AUTO', 'AWAY', 'BABE',
  'BABY', 'BACK', 'BAKE', 'BALL', 'BAND', 'BANG', 'BANK', 'BARE', 'BARK',
  'BARN', 'BASE', 'BASH', 'BATH', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT',
  'BECK', 'BEEF', 'BEEN', 'BEEP', 'BEER', 'BELL', 'BELT', 'BEND', 'BENT',
  'BEST', 'BETA', 'BETS', 'BIBLE', 'BIDE', 'BIKE', 'BILL', 'BIND', 'BIRD',
  'BITE', 'BITS', 'BLAB', 'BLEW', 'BLIP', 'BLOB', 'BLOG', 'BLOW', 'BLUE',
  'BLUR', 'BOAR', 'BOAT', 'BODY', 'BOIL', 'BOLD', 'BOLT', 'BOMB', 'BOND',
  'BONE', 'BOOK', 'BOOM', 'BOOT', 'BORE', 'BORN', 'BOSS', 'BOTH', 'BOUT',
  'BOWL', 'BRAG', 'BRAN', 'BRAT', 'BRAY', 'BRED', 'BREW', 'BRIM', 'BUCK',
  'BULB', 'BULK', 'BULL', 'BUMP', 'BUNK', 'BUNT', 'BUOY', 'BURN', 'BURST',
  'BURY', 'BUSH', 'BUSY', 'BUZZ', 'CAFE', 'CAGE', 'CAKE', 'CALF', 'CALL',
  'CALM', 'CAME', 'CAMP', 'CANE', 'CAPE', 'CARD', 'CARE', 'CART', 'CASE',
  'CASH', 'CAST', 'CAVE', 'CEIL', 'CELL', 'CENT', 'CHAD', 'CHAIN', 'CHAT',
  'CHEF', 'CHEW', 'CHIN', 'CHIP', 'CHOP', 'CHOW', 'CHUG', 'CHUM', 'CITE',
  'CITY', 'CLAD', 'CLAM', 'CLAN', 'CLAP', 'CLAW', 'CLAY', 'CLEW', 'CLIP',
  'CLOD', 'CLOG', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE', 'COIL', 'COIN',
  'COLD', 'COLT', 'COMB', 'COME', 'CONE', 'COOK', 'COOL', 'COPE', 'COPY',
  'CORD', 'CORE', 'CORK', 'CORN', 'COST', 'COZY', 'CRAB', 'CREW', 'CRIB',
  'CROP', 'CROW', 'CUBE', 'CUFF', 'CULL', 'CULT', 'CUP', 'CURB', 'CURE',
  'CURL', 'CURT', 'CUSP', 'CUTE', 'DAME', 'DAMP', 'DANCE', 'DARE', 'DARK',
  'DARN', 'DART', 'DASH', 'DATA', 'DATE', 'DAWN', 'DAYS', 'DAZE', 'DEAD',
  'DEAL', 'DEAN', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEM', 'DEEP', 'DEER',
  'DEFT', 'DELL', 'DEMO', 'DENT', 'DENY', 'DESK', 'DIAL', 'DICE', 'DIED',
  'DIET', 'DIME', 'DINE', 'DING', 'DINT', 'DIPS', 'DIRT', 'DISH', 'DIVE',
  'DOCK', 'DOES', 'DOGS', 'DOLE', 'DOLL', 'DOME', 'DONE', 'DOOM', 'DOOR',
  'DOSE', 'DOTE', 'DOTS', 'DOVE', 'DOWN', 'DOZE', 'DRAB', 'DRAG', 'DRAM',
  'DRAW', 'DREW', 'DRIP', 'DROP', 'DRUM', 'DUAL', 'DUCK', 'DUCT', 'DUDE',
  'DUEL', 'DUES', 'DUKE', 'DULL', 'DUMB', 'DUMP', 'DUNE', 'DUNK', 'DUST',
  'DUTY', 'DYED', 'DYER', 'DYES', 'EACH', 'EAGER', 'EAGLE', 'EARL', 'EARN',
  'EARS', 'EASE', 'EAST', 'EASY', 'EATS', 'ECHO', 'EDGE', 'EDIT', 'EELS',
  'EGGS', 'ELMS', 'ELSE', 'EMIT', 'ENDS', 'ENVOY', 'EPIC', 'ERA', 'ERAS',
  'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXCEL', 'EXIT', 'FACE', 'FACT', 'FADE',
  'FAIL', 'FAIR', 'FAKE', 'FALL', 'FAME', 'FANG', 'FANS', 'FARE', 'FARM',
  'FAST', 'FATE', 'FAWN', 'FEAR', 'FEAT', 'FEED', 'FEEL', 'FEET', 'FELL',
  'FELT', 'FEND', 'FERN', 'FEST', 'FEUD', 'FIAT', 'FIBS', 'FIERY', 'FIFE',
  'FIGS', 'FILE', 'FILL', 'FILM', 'FIND', 'FINE', 'FINK', 'FINS', 'FIRE',
  'FIRM', 'FISH', 'FIST', 'FITS', 'FIVE', 'FIZZ', 'FLAG', 'FLAK', 'FLAM',
  'FLAP', 'FLAT', 'FLAW', 'FLEA', 'FLED', 'FLEE', 'FLEW', 'FLEX', 'FLIP',
  'FLOW', 'FLUB', 'FLUE', 'FLU', 'FLUX', 'FLYER', 'FOAL', 'FOAM', 'FOIL',
  'FOLD', 'FOLK', 'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FORD', 'FORE',
  'FORK', 'FORM', 'FORT', 'FOUL', 'FOUR', 'FOWL', 'FOXY', 'FRAIL', 'FRAT',
  'FRAY', 'FREE', 'FRET', 'FROG', 'FROM', 'FUEL', 'FULL', 'FUND', 'FUNK',
  'FURL', 'FURY', 'FUSE', 'FUSS', 'FUZZ', 'GABS', 'GAIN', 'GALA', 'GALE',
  'GAME', 'GANG', 'GARB', 'GARDEN', 'GATE', 'GAVE', 'GAZE', 'GEAR', 'GEEK',
  'GEL', 'GEMS', 'GENE', 'GENT', 'GERM', 'GIFT', 'GIGS', 'GILD', 'GILL',
  'GILT', 'GIRL', 'GIVE', 'GLAD', 'GLAM', 'GLEE', 'GLEN', 'GLIB', 'GLUE',
  'GLUT', 'GNAT', 'GOAD', 'GOAL', 'GOAT', 'GOES', 'GOLD', 'GOLF', 'GONE',
  'GONG', 'GOOD', 'GOOF', 'GORE', 'GOWN', 'GRAB', 'GRAM', 'GRAY', 'GREW',
  'GRID', 'GRIM', 'GRIN', 'GRIP', 'GRIT', 'GROW', 'GRUB', 'GUFF', 'GULF',
  'GULL', 'GULP', 'GUMS', 'GURU', 'GUSH', 'GUST', 'GUTS', 'GUYS', 'HABIT',
  'HACK', 'HAIL', 'HAIR', 'HALE', 'HALF', 'HALL', 'HALT', 'HAND', 'HANG',
  'HANK', 'HARD', 'HARM', 'HARP', 'HART', 'HASH', 'HASTE', 'HAT', 'HATE',
  'HAUL', 'HAVE', 'HAWK', 'HAZE', 'HEAD', 'HEAL', 'HEAP', 'HEAR', 'HEAT',
  'HEED', 'HEEL', 'HEFT', 'HEIR', 'HELD', 'HELL', 'HELM', 'HELP', 'HEMP',
  'HENS', 'HERB', 'HERD', 'HERE', 'HERO', 'HEW', 'HIDE', 'HIGH', 'HIKE',
  'HILL', 'HILT', 'HIND', 'HINT', 'HIPS', 'HIRE', 'HISS', 'HITS', 'HIVE',
  'HOAX', 'HOBBY', 'HOGS', 'HOLD', 'HOLE', 'HOLY', 'HOME', 'HONE', 'HOOD',
  'HOOF', 'HOOK', 'HOOP', 'HOOT', 'HOPE', 'HOPS', 'HORN', 'HOSE', 'HOST',
  'HOUR', 'HOWL', 'HUGE', 'HULL', 'HUMP', 'HUNG', 'HUNT', 'HURL', 'HUSH',
  'HUT', 'ICON', 'IDEA', 'IDLE', 'INCH', 'INTO', 'IONS', 'IRKS', 'IRON',
  'ISLE', 'ITCH', 'ITEM', 'JACK', 'JADE', 'JAIL', 'JAMS', 'JARS', 'JAZZ',
  'JEAN', 'JEEP', 'JERK', 'JEST', 'JETS', 'JOBS', 'JOGS', 'JOIN', 'JOKE',
  'JOLT', 'JUMP', 'JUNE', 'JUNK', 'JURY', 'JUST', 'JUTS', 'KEEN', 'KEEP',
  'KEGS', 'KELP', 'KEPT', 'KICK', 'KIDS', 'KILN', 'KIND', 'KING', 'KISS',
  'KITE', 'KITS', 'KNEE', 'KNEW', 'KNIT', 'KNOB', 'KNOT', 'KNOW', 'LABS',
  'LACE', 'LACK', 'LADS', 'LADY', 'LAID', 'LAKE', 'LAMB', 'LAMP', 'LAND',
  'LANE', 'LARD', 'LARK', 'LASH', 'LASS', 'LAST', 'LATE', 'LATH', 'LAUD',
  'LAWN', 'LAWS', 'LAYS', 'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN', 'LEAP',
  'LEEK', 'LEER', 'LEFT', 'LEGS', 'LEND', 'LENT', 'LESS', 'LIAR', 'LICE',
  'LICK', 'LIDS', 'LIED', 'LIEN', 'LIES', 'LIFE', 'LIFT', 'LIKE', 'LILY',
  'LIMA', 'LIMB', 'LIME', 'LINE', 'LINK', 'LINT', 'LION', 'LIPS', 'LIRA',
  'LIST', 'LIVE', 'LOAD', 'LOAF', 'LOAN', 'LOCK', 'LOFT', 'LOGS', 'LONE',
  'LONG', 'LOOK', 'LOOM', 'LOON', 'LOOP', 'LOOT', 'LORD', 'LORE', 'LOSE',
  'LOSS', 'LOST', 'LOTS', 'LOUD', 'LOVE', 'LUCK', 'LULL', 'LUMP', 'LUNG',
  'LURE', 'LUSH', 'LUST', 'LUTE', 'LYNX', 'MADE', 'MAGE', 'MAGIC', 'MAID',
  'MAIL', 'MAIM', 'MAIN', 'MAKE', 'MALE', 'MALL', 'MALT', 'MAMA', 'MANE',
  'MANGY', 'MANY', 'MAPS', 'MARE', 'MARK', 'MARS', 'MART', 'MASH', 'MASK',
  'MASS', 'MAST', 'MATE', 'MATH', 'MATS', 'MATT', 'MAUL', 'MAYOR', 'MAZE',
  'MEAD', 'MEAL', 'MEAN', 'MEAT', 'MEET', 'MELD', 'MELT', 'MEND', 'MENU',
  'MEOW', 'MERE', 'MESH', 'MESS', 'MICE', 'MICS', 'MILD', 'MILE', 'MILK',
  'MILL', 'MIND', 'MINE', 'MINT', 'MIRTH', 'MISE', 'MISS', 'MIST', 'MITE',
  'MITT', 'MOAN', 'MOCK', 'MODE', 'MOLD', 'MOLE', 'MOLL', 'MOLT', 'MONK',
  'MOOD', 'MOON', 'MOOR', 'MOOT', 'MOPS', 'MORE', 'MORN', 'MOSS', 'MOST',
  'MOTH', 'MOTOR', 'MOUNT', 'MOURN', 'MOUSE', 'MOUTH', 'MOVE', 'MUCH',
  'MUCK', 'MUDS', 'MUFF', 'MUGS', 'MULE', 'MULL', 'MUMS', 'MUSE', 'MUSH',
  'MUSIC', 'MUST', 'MUTE', 'MUTT', 'MYTH', 'NAIL', 'NAME', 'NAPE', 'NAPS',
  'NAVE', 'NAVY', 'NEAR', 'NEAT', 'NECK', 'NEED', 'NEON', 'NEST', 'NETS',
  'NEWS', 'NEWT', 'NEXT', 'NICE', 'NICK', 'NIGH', 'NINE', 'NIPS', 'NODS',
  'NOEL', 'NOOK', 'NOON', 'NORM', 'NOSE', 'NOTE', 'NOUN', 'NOVA', 'NUDE',
  'NULL', 'NUMB', 'NUNS', 'NUTS', 'OAKS', 'OARS', 'OATH', 'OATS', 'OBEY',
  'ODDS', 'OFFS', 'OILS', 'OKAY', 'OLDS', 'OMEN', 'OMIT', 'ONES', 'ONLY',
  'ONTO', 'OOPS', 'OPEN', 'ORAL', 'ORBS', 'ORES', 'ORGY', 'OURS', 'OVAL',
  'OVEN', 'OVER', 'OWES', 'OWLS', 'OWNS', 'PACE', 'PACK', 'PACT', 'PADS',
  'PAGE', 'PAID', 'PAIL', 'PAIN', 'PAIR', 'PALE', 'PALS', 'PANE', 'PANG',
  'PANS', 'PANT', 'PAPA', 'PARE', 'PARK', 'PART', 'PASS', 'PAST', 'PATE',
  'PATH', 'PATS', 'PAVE', 'PAWS', 'PEAK', 'PEAL', 'PEAR', 'PEAS', 'PEAT',
  'PECK', 'PEEK', 'PEEL', 'PEEP', 'PEER', 'PEGS', 'PELT', 'PEND', 'PENS',
  'PEPS', 'PERK', 'PEST', 'PETS', 'PEWS', 'PICK', 'PICS', 'PIE', 'PIER',
  'PIES', 'PIGS', 'PILE', 'PILL', 'PINE', 'PING', 'PINK', 'PINS', 'PINT',
  'PIPE', 'PIPS', 'PIT', 'PITY', 'PLAN', 'PLAT', 'PLAY', 'PLEA', 'PLOD',
  'PLOP', 'PLOT', 'PLOW', 'PLUCK', 'PLUG', 'PLUM', 'PLUS', 'PODS', 'POEM',
  'POET', 'POKE', 'POLE', 'POLL', 'POLO', 'POND', 'PONY', 'POOL', 'POOR',
  'POPE', 'POPS', 'PORE', 'PORK', 'PORT', 'POSE', 'POST', 'POTS', 'POUR',
  'POUT', 'PRAM', 'PRAY', 'PREP', 'PREY', 'PRICE', 'PRIDE', 'PRIM', 'PRINT',
  'PRIOR', 'PRISM', 'PRIVY', 'PRIZE', 'PROD', 'PROM', 'PROP', 'PROSE',
  'PROUD', 'PROVE', 'PROW', 'PUCK', 'PUFF', 'PULL', 'PULP', 'PULSE', 'PUMP',
  'PUNCH', 'PUNK', 'PUNS', 'PUNT', 'PUPPY', 'PURE', 'PURL', 'PURR', 'PUSH',
  'PUTS', 'PUTT', 'PYRE', 'QUAD', 'QUAY', 'QUEEN', 'QUELL', 'QUERY', 'QUEST',
  'QUEUE', 'QUICK', 'QUIET', 'QUILT', 'QUIP', 'QUIT', 'QUIZ', 'QUOTA',
  'QUOTE', 'RACE', 'RACK', 'RAGE', 'RAGS', 'RAID', 'RAIL', 'RAIN', 'RAKE',
  'RANG', 'RANK', 'RANT', 'RAPS', 'RAPT', 'RARE', 'RASH', 'RAT', 'RATE',
  'RATS', 'RAVE', 'RAYS', 'READ', 'REAL', 'REAM', 'REAP', 'REAR', 'REED',
  'REEF', 'REEL', 'REIN', 'RELY', 'RENT', 'REPS', 'REST', 'RIBS', 'RICE',
  'RICH', 'RIDE', 'RIFT', 'RIGS', 'RILE', 'RIMS', 'RIND', 'RING', 'RIOT',
  'RIPE', 'RISE', 'RISK', 'RITE', 'RIVAL', 'RIVER', 'ROAD', 'ROAM', 'ROAR',
  'ROBE', 'ROBIN', 'ROCK', 'RODE', 'RODS', 'ROLE', 'ROLL', 'ROOF', 'ROOM',
  'ROOT', 'ROPE', 'ROSE', 'ROSY', 'ROTS', 'ROUGH', 'ROUND', 'ROUTE', 'ROVE',
  'ROWS', 'RUBY', 'RUDE', 'RUGS', 'RUIN', 'RULE', 'RUM', 'RUMP', 'RUNS',
  'RUNT', 'RUSE', 'RUSH', 'RUST', 'RUTS', 'SACK', 'SAFE', 'SAGA', 'SAGE',
  'SAID', 'SAIL', 'SAKE', 'SALE', 'SALT', 'SAME', 'SAND', 'SANE', 'SANG',
  'SANK', 'SANS', 'SAPS', 'SARI', 'SASH', 'SATE', 'SAVE', 'SAWS', 'SAYS',
  'SCAB', 'SCAM', 'SCAN', 'SCAR', 'SCENT', 'SCOLD', 'SCONE', 'SCOOP',
  'SCOPE', 'SCORE', 'SCORN', 'SCOUT', 'SCRAM', 'SCRAP', 'SCREW', 'SCRUB',
  'SCUM', 'SEAL', 'SEAM', 'SEAR', 'SEAS', 'SEAT', 'SECT', 'SEED', 'SEEK',
  'SEEM', 'SEEN', 'SEEP', 'SEER', 'SEES', 'SEIZE', 'SELF', 'SELL', 'SEMI',
  'SEND', 'SENT', 'SEPT', 'SERF', 'SETS', 'SEWN', 'SEWS', 'SEXY', 'SHAD',
  'SHAG', 'SHAH', 'SHAM', 'SHANK', 'SHAPE', 'SHARD', 'SHARE', 'SHARK',
  'SHARN', 'SHARP', 'SHAVE', 'SHAWL', 'SHEAF', 'SHEAR', 'SHED', 'SHEEN',
  'SHEEP', 'SHEER', 'SHEET', 'SHELF', 'SHELL', 'SHIFT', 'SHINE', 'SHINY',
  'SHIP', 'SHIRE', 'SHIRT', 'SHOCK', 'SHOE', 'SHONE', 'SHOOK', 'SHORE',
  'SHORN', 'SHORT', 'SHOUT', 'SHOVE', 'SHOWN', 'SHOWS', 'SHREW', 'SHRUB',
  'SHRUG', 'SHUT', 'SHY', 'SICK', 'SIDE', 'SIEGE', 'SIENNA', 'SIFT',
  'SIGH', 'SIGN', 'SILK', 'SILL', 'SILLY', 'SILO', 'SILT', 'SINCE',
  'SING', 'SINK', 'SINS', 'SIRE', 'SIRS', 'SITE', 'SITS', 'SIX', 'SIZE',
  'SKI', 'SKID', 'SKILL', 'SKIN', 'SKIP', 'SKIT', 'SKULL', 'SKY', 'SLAB',
  'SLACK', 'SLAIN', 'SLAM', 'SLANT', 'SLAP', 'SLASH', 'SLATE', 'SLAVE',
  'SLED', 'SLEEK', 'SLEEP', 'SLEET', 'SLEPT', 'SLICE', 'SLICK', 'SLID',
  'SLIDE', 'SLIM', 'SLIME', 'SLING', 'SLIP', 'SLIT', 'SLOG', 'SLOOP',
  'SLOPE', 'SLOSH', 'SLOT', 'SLOW', 'SLUG', 'SLUM', 'SLUMP', 'SLUR',
  'SLUSH', 'SLY', 'SMACK', 'SMALL', 'SMART', 'SMASH', 'SMELL', 'SMELT',
  'SMILE', 'SMIRK', 'SMITH', 'SMOCK', 'SMOKE', 'SMOOTH', 'SMUG', 'SMUT',
  'SNACK', 'SNAG', 'SNAIL', 'SNAKE', 'SNARE', 'SNARL', 'SNEAK', 'SNEER',
  'SNIDE', 'SNIFF', 'SNIPE', 'SNOB', 'SNOOD', 'SNOOP', 'SNORE', 'SNORT',
  'SNOW', 'SNUB', 'SNUCK', 'SNUFF', 'SNUG', 'SOAK', 'SOAP', 'SOAR',
  'SOBER', 'SOCK', 'SODA', 'SOFA', 'SOFT', 'SOIL', 'SOLAR', 'SOLD',
  'SOLE', 'SOLID', 'SOLO', 'SOLVE', 'SOME', 'SONG', 'SONS', 'SOON',
  'SOOT', 'SORE', 'SORT', 'SOUL', 'SOUND', 'SOUP', 'SOUR', 'SOURCE',
  'SOUTH', 'SOW', 'SPACE', 'SPADE', 'SPANK', 'SPARE', 'SPARK', 'SPASM',
  'SPATE', 'SPAWN', 'SPEAK', 'SPEAR', 'SPECK', 'SPEED', 'SPELL', 'SPEND',
  'SPENT', 'SPERM', 'SPICE', 'SPILL', 'SPIN', 'SPINE', 'SPIRE', 'SPITE',
  'SPLIT', 'SPOKE', 'SPOOF', 'SPOOK', 'SPOOL', 'SPOON', 'SPORE', 'SPORT',
  'SPOT', 'SPOUT', 'SPRAIN', 'SPRAY', 'SPREAD', 'SPRIG', 'SPRING', 'SPUR',
  'SPY', 'SQUAD', 'SQUAT', 'SQUEAK', 'SQUIB', 'SQUID', 'STAB', 'STACK',
  'STAFF', 'STAGE', 'STAIN', 'STAIR', 'STAKE', 'STALE', 'STALL', 'STAMP',
  'STAND', 'STAPH', 'STAPLE', 'STAR', 'STARE', 'STARK', 'START', 'STASH',
  'STATE', 'STAVE', 'STAY', 'STEAD', 'STEAK', 'STEAL', 'STEAM', 'STEED',
  'STEEL', 'STEEP', 'STEER', 'STEM', 'STEP', 'STERN', 'STICK', 'STIFF',
  'STILL', 'STING', 'STINK', 'STINT', 'STIR', 'STOCK', 'STOIC', 'STOLE',
  'STOMP', 'STONE', 'STOOD', 'STOOL', 'STOOP', 'STOP', 'STORE', 'STORM',
  'STORY', 'STOUT', 'STOVE', 'STRAP', 'STRAW', 'STRAY', 'STREAK', 'STREAM',
  'STREET', 'STRESS', 'STRETCH', 'STREW', 'STRICT', 'STRIDE', 'STRIFE',
  'STRIKE', 'STRING', 'STRIP', 'STRIVE', 'STROKE', 'STROLL', 'STRONG',
  'STRUT', 'STUCK', 'STUD', 'STUDY', 'STUFF', 'STUMP', 'STUNG', 'STUN',
  'STUNT', 'STYLE', 'SUAVE', 'SUB', 'SUBTLE', 'SUCH', 'SUCK', 'SUEDE',
  'SUFFER', 'SUGAR', 'SUIT', 'SUITE', 'SULK', 'SUM', 'SUMMARY', 'SUMMIT',
  'SUN', 'SUNG', 'SUNK', 'SUNNY', 'SUPER', 'SUPPER', 'SURE', 'SURF',
  'SURGE', 'SURLY', 'SURVEY', 'SWAB', 'SWAG', 'SWAM', 'SWAMP', 'SWAN',
  'SWAP', 'SWARM', 'SWAY', 'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL',
  'SWEPT', 'SWIFT', 'SWIM', 'SWINE', 'SWING', 'SWIPE', 'SWIRL', 'SWITCH',
  'SWORD', 'SWORE', 'SWORN', 'SWUNG', 'SYNC', 'TAB', 'TABLE', 'TACK',
  'TACT', 'TAIL', 'TAINT', 'TAKE', 'TALE', 'TALK', 'TALL', 'TAME',
  'TANG', 'TANK', 'TAPE', 'TAPS', 'TARE', 'TARN', 'TARP', 'TART',
  'TASK', 'TASTE', 'TASTY', 'TAT', 'TAX', 'TAXI', 'TEA', 'TEACH',
  'TEAK', 'TEAL', 'TEAM', 'TEAR', 'TEASE', 'TECH', 'TEEN', 'TEETH',
  'TELL', 'TEMPER', 'TEMPLE', 'TEMPT', 'TEN', 'TEND', 'TENSE', 'TENT',
  'TERM', 'TERN', 'TERSE', 'TEST', 'TEXT', 'THAN', 'THANK', 'THAT',
  'THAW', 'THE', 'THEIR', 'THEM', 'THEME', 'THEN', 'THESE', 'THEY',
  'THICK', 'THIEF', 'THIN', 'THING', 'THINK', 'THIRD', 'THORN', 'THOSE',
  'THOUGH', 'THOUGHT', 'THREAD', 'THREAT', 'THREE', 'THREW', 'THRILL',
  'THROAT', 'THRONE', 'THRONG', 'THROUGH', 'THROW', 'THRUST', 'THUMB',
  'THUMP', 'THY', 'TICK', 'TIDE', 'TIDY', 'TIE', 'TIER', 'TIGER',
  'TIGHT', 'TILE', 'TILL', 'TILT', 'TIME', 'TIMID', 'TIN', 'TINT',
  'TINY', 'TIP', 'TIRE', 'TIRED', 'TISSUE', 'TITLE', 'TOAD', 'TOAST',
  'TODAY', 'TOE', 'TOIL', 'TOKEN', 'TOLD', 'TOLL', 'TOMB', 'TOME',
  'TONE', 'TONG', 'TONIC', 'TOOK', 'TOOL', 'TOOT', 'TOP', 'TOPIC',
  'TOPS', 'TORCH', 'TORE', 'TORN', 'TORSO', 'TORT', 'TOSS', 'TOTAL',
  'TOUCH', 'TOUGH', 'TOUR', 'TOUT', 'TOW', 'TOWARD', 'TOWEL', 'TOWER',
  'TOWN', 'TOY', 'TOYS', 'TRACE', 'TRACK', 'TRACT', 'TRADE', 'TRAIL',
  'TRAIN', 'TRAIT', 'TRAMP', 'TRAP', 'TRASH', 'TRAY', 'TREAD', 'TREAT',
  'TREE', 'TREK', 'TREND', 'TRIAL', 'TRIBE', 'TRICK', 'TRIED', 'TRIES',
  'TRIG', 'TRIM', 'TRIO', 'TRIP', 'TROD', 'TROLL', 'TROOP', 'TROPIC',
  'TROT', 'TROUBLE', 'TROUSERS', 'TROUT', 'TROY', 'TRUCE', 'TRUCK',
  'TRUE', 'TRULY', 'TRUMP', 'TRUNK', 'TRUST', 'TRUTH', 'TRY', 'TRYING',
  'TUBE', 'TUCK', 'TUFT', 'TUG', 'TULIP', 'TUMBLE', 'TUNA', 'TUNE',
  'TUNIC', 'TURF', 'TURN', 'TUSK', 'TUT', 'TUTOR', 'TWIG', 'TWIN',
  'TWINE', 'TWIRL', 'TWIST', 'TWO', 'TYPE', 'TYPO', 'UGLY', 'ULTRA',
  'UMPIRE', 'UNABLE', 'UNCLE', 'UNDER', 'UNION', 'UNITE', 'UNITY',
  'UNLESS', 'UNTIL', 'UPON', 'UPPER', 'UPSET', 'URBAN', 'URGE',
  'USAGE', 'USE', 'USED', 'USER', 'USES', 'USUAL', 'UTTER', 'VACANT',
  'VACUUM', 'VAIN', 'VALE', 'VALID', 'VALLEY', 'VALUE', 'VALVE', 'VAMP',
  'VAN', 'VANE', 'VAPOR', 'VARY', 'VASE', 'VAST', 'VAULT', 'VEAL',
  'VEIL', 'VEIN', 'VELVET', 'VENDOR', 'VENT', 'VENUE', 'VERB', 'VERDICT',
  'VERIFY', 'VERSE', 'VERSION', 'VERY', 'VEST', 'VETO', 'VIAL', 'VIBE',
  'VICE', 'VICTIM', 'VIDEO', 'VIEW', 'VIGIL', 'VILLA', 'VINE', 'VINYL',
  'VIOLA', 'VIOLET', 'VIPER', 'VIRAL', 'VIRGIN', 'VIRTUE', 'VIRUS',
  'VISA', 'VISION', 'VISIT', 'VISITOR', 'VISTA', 'VITAL', 'VIVID',
  'VOCAL', 'VOICE', 'VOID', 'VOLT', 'VOLUME', 'VOTE', 'VOTER', 'VOW',
  'VOWEL', 'VOYAGE', 'WADE', 'WAGE', 'WAGON', 'WAIST', 'WAIT', 'WAKE',
  'WALK', 'WALL', 'WAND', 'WANE', 'WANT', 'WARD', 'WARM', 'WARN',
  'WASH', 'WASP', 'WASTE', 'WATCH', 'WATER', 'WAVE', 'WAX', 'WAY',
  'WEAK', 'WEALTH', 'WEAPON', 'WEAR', 'WEAVE', 'WEB', 'WED', 'WEDGE',
  'WEED', 'WEEK', 'WEEP', 'WEIGH', 'WEIRD', 'WELCOME', 'WELD', 'WELL',
  'WENT', 'WEPT', 'WERE', 'WEST', 'WET', 'WHALE', 'WHAT', 'WHEAT',
  'WHEEL', 'WHEN', 'WHERE', 'WHICH', 'WHILE', 'WHIM', 'WHINE', 'WHIP',
  'WHIRL', 'WHISK', 'WHITE', 'WHO', 'WHOLE', 'WHOM', 'WHOSE', 'WHY',
  'WICK', 'WIDE', 'WIDEN', 'WIDER', 'WIDOW', 'WIDTH', 'WIELD', 'WIFE',
  'WILD', 'WILL', 'WIN', 'WIND', 'WINDOW', 'WINE', 'WING', 'WINK',
  'WINNER', 'WINTER', 'WIPE', 'WIRE', 'WISDOM', 'WISE', 'WISH', 'WISP',
  'WITH', 'WITTY', 'WOE', 'WOKE', 'WOLF', 'WOMAN', 'WOMEN', 'WON',
  'WONDER', 'WOOD', 'WOOL', 'WORD', 'WORK', 'WORLD', 'WORM', 'WORN',
  'WORRY', 'WORSE', 'WORST', 'WORTH', 'WOULD', 'WOUND', 'WOVEN', 'WRAP',
  'WRATH', 'WRECK', 'WRIST', 'WRITE', 'WRITER', 'WRONG', 'WROTE', 'YACHT',
  'YARD', 'YARN', 'YAWN', 'YEAR', 'YEARN', 'YEAST', 'YELL', 'YELLOW',
  'YES', 'YET', 'YIELD', 'YOGA', 'YOKE', 'YOLK', 'YOU', 'YOUNG',
  'YOUR', 'YOUTH', 'ZEBRA', 'ZERO', 'ZEST', 'ZINC', 'ZONE', 'ZOOM',
];

// Fast lookup set, built once.
export const WORD_SET = new Set(WORD_LIST);

// Frequency-weighted bag for drawing filler letters (common letters appear more).
const FREQUENCY_BAG = 'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';

// Seeded RNG (mulberry32) so screenshot states are reproducible.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomLetter(rng) {
  return FREQUENCY_BAG[Math.floor(rng() * FREQUENCY_BAG.length)];
}

// Deal a fresh rack of 7 tiles. It always hides at least one playable word:
// the first tiles spell a random dictionary word, the rest are filler.
export function dealRack(rng) {
  const shortWords = WORD_LIST.filter((w) => w.length >= 3 && w.length <= 5);
  const hidden = shortWords[Math.floor(rng() * shortWords.length)];
  const tiles = hidden.split('');
  while (tiles.length < 7) tiles.push(randomLetter(rng));
  // Shuffle.
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

// Can `word` be spelled from the rack's tiles (each tile used once)?
export function canSpell(word, rack) {
  const pool = [...rack];
  for (const ch of word) {
    const i = pool.indexOf(ch);
    if (i === -1) return false;
    pool.splice(i, 1);
  }
  return true;
}

// Is there any dictionary word this rack can spell?
export function rackHasWord(rack) {
  return WORD_LIST.some((w) => w.length >= 3 && canSpell(w, rack));
}

// Replace consumed tiles with fresh random letters, keeping the rack playable.
export function refillRack(rack, rng) {
  const fresh = rack.map((t) => (t === null ? randomLetter(rng) : t));
  if (!rackHasWord(fresh)) {
    // Force playability: plant a whole short word's letters into the rack
    // at random positions, so that word is spellable from these tiles.
    // (Planting a single letter, as before, could still leave no word.)
    const shortWords = WORD_LIST.filter((w) => w.length >= 3 && w.length <= 4);
    const hidden = shortWords[Math.floor(rng() * shortWords.length)];
    const positions = [...fresh.keys()].sort(() => rng() - 0.5).slice(0, hidden.length);
    hidden.split('').forEach((ch, k) => { fresh[positions[k]] = ch; });
  }
  return fresh;
}
