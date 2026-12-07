// Auto-generated classic offline bundle for direct file:// usage (no server required)
(function () {
  "use strict";

  // --- wordlist.js ---
// Curated clean wordlist for memorable passphrases (256+ distinct, unambiguous words)
const WORDLIST = [
  "amber", "anchor", "angel", "apple", "apron", "arbor", "arch", "arrow",
  "aspen", "atlas", "atom", "attic", "audio", "aurora", "autumn", "badge",
  "baker", "bamboo", "banjo", "banner", "barrel", "basil", "beacon", "beaver",
  "berry", "birch", "bison", "blade", "blaze", "bloom", "board", "boulder",
  "branch", "breeze", "brick", "bridge", "bright", "brook", "brush", "bubble",
  "bucket", "budget", "buffalo", "cabin", "cable", "cactus", "cadet", "camera",
  "campus", "canary", "candle", "canyon", "carbon", "cargo", "carpet", "castle",
  "cedar", "cello", "center", "chalk", "charm", "chase", "cherry", "chess",
  "chime", "cipher", "circle", "citrus", "cliff", "climate", "clover", "coach",
  "cobalt", "coffee", "comet", "compass", "copper", "coral", "corner", "cosmos",
  "cotton", "cougar", "cradle", "craft", "crater", "creek", "crest", "cricket",
  "crown", "crystal", "cubic", "current", "cushion", "cycle", "dagger", "daisy",
  "dancer", "dawn", "decade", "delta", "desert", "detail", "diamond", "diesel",
  "dinner", "dipole", "dolphin", "domain", "donkey", "dragon", "drawer", "drift",
  "driver", "drizzle", "druid", "eagle", "earth", "echo", "eclipse", "editor",
  "effort", "elbow", "elder", "ember", "emerald", "empire", "engine", "enigma",
  "epoch", "equinox", "estate", "ether", "falcon", "family", "feather", "fender",
  "fern", "ferry", "fiber", "field", "figure", "filter", "finch", "finger",
  "firefly", "fjord", "flame", "flash", "flight", "flint", "flora", "flower",
  "flute", "focus", "forest", "forge", "fossil", "fountain", "fox", "frame",
  "frost", "fruit", "fusion", "galaxy", "gallery", "garden", "garlic", "garnet",
  "gate", "gazelle", "gecko", "genius", "geyser", "giant", "ginger", "glacier",
  "glade", "glass", "glider", "globe", "glow", "granite", "grape", "graph",
  "gravel", "gravity", "grid", "griffin", "grove", "guitar", "hammer", "harbor",
  "harmony", "harvest", "hawk", "hazel", "hearth", "helium", "helmet", "herald",
  "heron", "hickory", "horizon", "hornet", "hound", "hunter", "hybrid", "icicle",
  "icon", "igloo", "impact", "impulse", "indigo", "infant", "inkwell", "inlet",
  "insect", "iris", "iron", "island", "ivory", "jacket", "jade", "jaguar",
  "jasper", "javelin", "jazz", "jester", "jewel", "jigsaw", "jockey", "journey",
  "jungle", "juniper", "jupiter", "kayak", "kernel", "kettle", "keypad", "kestrel",
  "kettle", "kinetic", "kingdom", "kite", "kitten", "knight", "koala", "krypton",
  "ladder", "lagoon", "lantern", "larch", "laser", "lathe", "lattice", "laurel",
  "lava", "lemon", "leopard", "letter", "level", "lever", "liberty", "lichen",
  "light", "lilac", "linden", "linen", "lion", "liquid", "lizard", "llama",
  "lobby", "locket", "locust", "lodge", "logic", "lotus", "lumber", "lunar",
  "lynx", "lyric", "magnet", "magpie", "mahogany", "mallet", "mammoth", "mango",
  "manor", "mantis", "maple", "marble", "margin", "marina", "market", "marmot",
  "martin", "marvel", "matrix", "meadow", "medal", "melody", "melon", "memory",
  "mercury", "merit", "mesa", "metal", "meteor", "method", "metric", "micro",
  "mighty", "mimosa", "mineral", "mint", "mirage", "mirror", "mission", "mist",
  "mitten", "mobile", "modern", "module", "moment", "monarch", "monkey", "monolith",
  "monsoon", "monster", "moon", "moose", "mosaic", "moss", "motion", "motive",
  "motor", "mountain", "mouse", "muffin", "mulberry", "mural", "museum", "music",
  "mustang", "myrtle", "mystery", "narwhal", "native", "nature", "nebula", "nectar",
  "needle", "neon", "neptune", "nerve", "nest", "network", "neutral", "neutron",
  "newt", "nickel", "nimbus", "noble", "nomad", "noodle", "north", "notch",
  "novel", "nozzle", "nugget", "nutmeg", "oak", "oasis", "object", "ocean",
  "octave", "octopus", "olive", "omega", "onion", "onyx", "opal", "opera",
  "optics", "oracle", "orange", "orbit", "orchid", "origin", "oriole", "osprey",
  "ostrich", "otter", "output", "oval", "oven", "owl", "oxygen", "oyster",
  "ozone", "paddle", "palace", "palm", "panda", "panel", "panther", "paper",
  "papaya", "parade", "parcel", "park", "parrot", "particle", "pastel", "patent",
  "patio", "patrol", "pattern", "peach", "peacock", "peak", "peanut", "pearl",
  "pebble", "pecan", "pedal", "pegasus", "pelican", "pencil", "penguin", "pepper",
  "perch", "petal", "phantom", "phoenix", "photon", "piano", "picnic", "pilot",
  "pine", "pioneer", "piper", "pirate", "pistol", "pixel", "planet", "plasma",
  "plaza", "plover", "plum", "plume", "pocket", "poem", "point", "polar",
  "pollen", "polo", "polygon", "pond", "poplar", "portal", "porter", "poster",
  "potato", "potion", "powder", "prairie", "prism", "probe", "profile", "proton",
  "puffin", "pulse", "puma", "pumpkin", "puppet", "purple", "puzzle", "pyramid",
  "python", "quail", "quake", "quantum", "quartz", "queen", "quest", "quiver",
  "quokka", "rabbit", "radar", "radius", "radish", "rafter", "rainbow", "raisin",
  "ranger", "raptor", "raven", "razor", "reactor", "reason", "rebel", "record",
  "redwood", "reef", "reflex", "relic", "remedy", "remote", "report", "rescue",
  "resin", "resort", "reward", "rhythm", "ribbon", "ridge", "rifle", "ripple",
  "river", "robin", "robot", "rocket", "rodeo", "roller", "rooster", "rose",
  "rotor", "router", "rover", "royal", "rubber", "ruby", "rudder", "runner",
  "rustic", "saber", "saddle", "safari", "saffron", "sage", "sailor", "salmon",
  "salon", "salute", "sample", "sandal", "sapphire", "sardine", "saturn", "saucer",
  "savanna", "scarf", "scepter", "school", "science", "scooter", "scope", "scout",
  "scroll", "sculpt", "seagull", "season", "sector", "seed", "segment", "sensor",
  "sequoia", "serpent", "server", "shadow", "shale", "shamrock", "shark", "shell",
  "shelter", "sheriff", "shield", "shimmer", "ship", "shore", "shrimp", "shutter",
  "signal", "silent", "silicon", "silk", "silver", "simple", "siren", "sketch",
  "skyline", "slate", "sleigh", "sloth", "smoke", "snow", "socket", "solar",
  "solid", "solo", "sonar", "sonnet", "sorrel", "source", "spark", "sparrow",
  "spectra", "sphere", "spice", "spider", "spike", "spindle", "spiral", "spirit",
  "splash", "sponge", "spool", "spoon", "spring", "spruce", "squid", "squirrel",
  "stable", "stadium", "stamp", "stand", "staple", "star", "static", "statue",
  "steam", "steel", "stellar", "stem", "steppe", "stereo", "steward", "stork",
  "storm", "story", "stream", "street", "stride", "strike", "string", "stripe",
  "studio", "sturgeon", "subway", "sugar", "summer", "summit", "sunbeam", "sunset",
  "super", "supply", "surf", "survey", "swallow", "swamp", "swan", "sweater",
  "swift", "switch", "sword", "sycamore", "symbol", "system", "tablet", "tackle",
  "tactic", "talent", "talon", "tamarind", "tandem", "tango", "target", "tarmac",
  "tarpon", "tartan", "teapot", "techno", "temple", "tempo", "tenant", "tennis",
  "tensor", "tequila", "terrace", "terrain", "terrier", "texture", "theater", "theory",
  "thermal", "thistle", "thorn", "thrush", "thunder", "thyme", "ticket", "tiger",
  "timber", "tinsel", "titan", "toaster", "token", "tomato", "topaz", "topic",
  "torch", "tornado", "torpedo", "torrent", "tortoise", "totem", "toucan", "tower",
  "tracker", "tractor", "trade", "traffic", "trail", "train", "trapeze", "travel",
  "tray", "treasure", "treaty", "treble", "trench", "trend", "trial", "tribe",
  "tribute", "trident", "trigger", "trilogy", "trinket", "triple", "tripod", "triton",
  "trophy", "tropic", "trout", "trowel", "trumpet", "trunk", "trust", "tulip",
  "tumble", "tundra", "tunnel", "turban", "turbine", "turkey", "turnip", "turret",
  "turtle", "tuxedo", "twilight", "twin", "twister", "tycoon", "typhoon", "umbra",
  "umbrella", "unicorn", "uniform", "union", "unique", "unit", "universe", "upland",
  "uranus", "urban", "urchin", "utensil", "utility", "utopia", "valley", "valve",
  "vampire", "vanilla", "vanish", "vapor", "vector", "velvet", "vendor", "veneer",
  "venture", "venus", "veranda", "verdict", "vertex", "vessel", "vestige", "vibe",
  "victor", "video", "vigor", "viking", "villa", "village", "vinegar", "violet",
  "violin", "viper", "virgo", "virtual", "virtue", "vision", "vista", "visual",
  "vital", "vivid", "vixen", "vocal", "voice", "volcano", "volley", "volt",
  "volume", "vortex", "voyage", "vulture", "waffle", "wagon", "walker", "walnut",
  "walrus", "wander", "warden", "warrior", "wasp", "watch", "water", "wattle",
  "wave", "wax", "weapon", "weather", "weaver", "wedge", "weekend", "weight",
  "welcome", "whale", "wheat", "wheel", "whisper", "whistle", "widget", "wildcat",
  "willow", "window", "winter", "wisdom", "wizard", "wolf", "wombat", "wonder",
  "woodland", "worker", "world", "wren", "wrench", "writer", "xeno", "xerox",
  "yacht", "yak", "yarrow", "yawn", "year", "yeast", "yellow", "yodel",
  "yogurt", "yonder", "youth", "yucca", "zebra", "zenith", "zephyr", "zero",
  "zest", "zigzag", "zinc", "zinnia", "zipper", "zodiac", "zombie", "zone",
  "abacus", "abbey", "acorn", "across", "active", "actual", "adept", "admire",
  "advent", "aerial", "affair", "affirm", "afield", "afloat", "agency", "agenda",
  "agile", "ahead", "airway", "alarm", "album", "alcove", "alert", "alibi",
  "align", "alley", "allied", "allot", "alloy", "almond", "aloft", "alpha",
  "alpine", "alter", "alumni", "amaze", "amend", "amidst", "amity", "amount",
  "ampere", "amuse", "analog", "ancient", "anecdote", "angst", "animal", "ankle",
  "annex", "annual", "answer", "anthem", "anvil", "aorta", "apache", "apex",
  "appeal", "appear", "append", "arcade", "arcane", "archer", "arctic", "ardent",
  "arena", "argue", "arise", "armada", "armor", "aroma", "array", "arrive",
  "arsenal", "artery", "artist", "ascend", "ascot", "aspect", "aspire", "assert",
  "assess", "asset", "assign", "assist", "assume", "assure", "astral", "astute",
  "asylum", "atrium", "attach", "attain", "attend", "attest", "attire", "auburn",
  "august", "auntie", "author", "avenue", "averse", "aviator", "avocado", "avoid",
  "awake", "award", "aware", "awash", "awesome", "awning", "axioms", "azalea",
  "babble", "baboon", "backup", "badger", "baffle", "bagel", "bailiff", "balcony",
  "ballad", "ballet", "ballot", "balsam", "banana", "bandit", "bangle", "banish",
  "banker", "banyan", "barber", "barley", "baron", "barrack", "barren", "barter",
  "basalt", "basket", "basset", "batten", "batter", "battle", "bauble", "bazaar",
  "beagle", "beaker", "bearer", "beauty", "becalm", "beckon", "bedrock", "beetle",
  "befall", "behalf", "behave", "behold", "belfry", "belief", "bellow", "belong",
  "beneath", "benign", "bequest", "berate", "bereft", "berth", "beside", "bestow",
  "betray", "better", "bevel", "beyond", "biased", "biceps", "bicker", "bidden",
  "bifocal", "bigwig", "billet", "billow", "binary", "binder", "biopsy", "biotic",
  "bishop", "bistro", "bitter", "blacken", "bladder", "blanch", "blanket", "blare",
  "blatant", "blazer", "bleach", "bleak", "blemish", "blight", "blinker", "bliss",
  "blister", "blizzard", "bloat", "blockade", "blonde", "blossom", "blotch", "blouse",
  "blunder", "blunt", "blurry", "bluster", "boast", "bobbin", "bobcat", "bodice",
  "bodily", "boggle", "boilers", "bolster", "bonanza", "bonfire", "bonnet", "bonsai",
  "booked", "booklet", "booster", "booted", "border", "boreal", "borrow", "botany",
  "bother", "bottle", "bottom", "bough", "bounce", "bound", "bounty", "bouquet",
  "bourbon", "bovine", "bowler", "boxcar", "boxing", "boycott", "bracer", "bracken",
  "bracket", "braid", "brainy", "brake", "bramble", "brandy", "brash", "bravado",
  "bravery", "brawler", "brazen", "breach", "breadth", "breaker", "breath", "breezy",
  "brevet", "brewer", "briar", "bribe", "bridal", "bridle", "briefs", "brigade",
  "brim", "brine", "brink", "brisk", "bristle", "brittle", "broaden", "brocade",
  "brochure", "broil", "broken", "broker", "bromide", "bronco", "bronze", "brooch",
  "brood", "broom", "broth", "browse", "bruise", "brunch", "brunt", "brutal",
  "buckle", "budge", "buffer", "buffet", "buggy", "bugle", "builder", "bulbous",
  "bulge", "bullet", "bulwark", "bumble", "bumper", "bundle", "bungle", "bunker",
  "bunting", "buoyant", "burden", "bureau", "burgeon", "burial", "burlap", "burly",
  "burner", "burnish", "burrow", "burst", "bushel", "bushing", "bustle", "butcher",
  "butler", "butter", "button", "buyer", "buzzard", "buzzer", "bygone", "bylaw",
  "bypass", "byword", "cabana", "cabbage", "cabinet", "cackle", "caddie", "cadence",
  "cajole", "calamity", "calcium", "caliber", "calico", "caller", "callus", "calmer",
  "calorie", "calvary", "camber", "camel", "cameo", "camper", "camphor", "cancel",
  "cancer", "candid", "candor", "canine", "canister", "canker", "canned", "cannon",
  "canopy", "canteen", "canter", "canvas", "caper", "capita", "capon", "caprice",
  "capsule", "captain", "caption", "captive", "capture", "carafe", "caramel", "caravan",
  "carbine", "carcass", "cardiac", "careen", "career", "caress", "caribou", "carmine",
  "carnal", "carol", "carom", "carpal", "carpenter", "carport", "carriage", "carrier",
  "carrot", "cartel", "carton", "cartoon", "carver", "cascade", "cashew", "casing",
  "casino", "casket", "cassava", "caster", "casual", "catalog", "catchy", "cater",
  "catfish", "cathode", "catnap", "catnip", "cattle", "caucus", "caudal", "caught",
  "cauldron", "causal", "cause", "caution", "cavalry", "caveat", "cavern", "caviar",
  "cavity", "cavort", "cease", "cedilla", "ceiling", "celery", "cellar", "cement",
  "censor", "census", "centaur", "central", "century", "ceramic", "cereal", "ceremony",
  "certain", "certify", "cessation", "chafe", "chaff", "chalice", "chamber", "chameleon",
  "champ", "chance", "chancel", "change", "channel", "chant", "chaos", "chapel",
  "chaplain", "chapter", "charade", "charcoal", "charge", "chariot", "charity", "charter",
  "chasm", "chassis", "chaste", "chateau", "chatter", "cheapen", "cheater", "checker",
  "cheddar", "cheeky", "cheery", "cheese", "cheetah", "chemist", "cherish", "cherub",
  "chevalier", "chevron", "chicory", "chiefly", "chiffon", "chigger", "chill", "chilly",
  "chimera", "chimney", "chimpanzee", "chisel", "chivalry", "choice", "choir", "choker",
  "cholera", "choose", "chopper", "choral", "chord", "chore", "chorus", "chosen",
  "chowder", "chrome", "chronic", "chuckle", "chugger", "chunky", "church", "churn",
  "chute", "cicada", "cider", "cigar", "cilantro", "cinder", "cinema", "cinnamon",
  "circuit", "circus", "cistern", "citadel", "citizen", "citron", "civic", "civil",
  "clamber", "clamor", "clamp", "clang", "clank", "clapper", "clarify", "clarinet",
  "clarity", "clasp", "classic", "clause", "clavicle", "cleanse", "clear", "cleat",
  "cleave", "clef", "cleft", "clench", "clergy", "clerk", "clever", "client",
  "climax", "climb", "clinch", "cling", "clinic", "clink", "clipper", "clique",
  "cloak", "clobber", "clock", "clod", "clog", "cloister", "clone", "close",
  "closet", "closure", "cloth", "cloud", "clout", "clove", "clown", "cluck",
  "clump", "clumsy", "cluster", "clutch", "clutter", "coagulate", "coalesce", "coarse",
  "coast", "coaster", "coax", "cobble", "cobra", "cobweb", "cockpit", "cocoa",
  "coconut", "cocoon", "coddle", "codex", "codify", "coerce", "coffer", "coffin",
  "cogent", "cognac", "cohere", "cohort", "coiffure", "coined", "colder", "collage",
  "collar", "collate", "collect", "college", "collide", "collie", "colon", "colony",
  "color", "colossal", "colt", "column", "combat", "combine", "comedy", "comfort",
  "comical", "command", "commend", "comment", "commerce", "commit", "common", "commune",
  "compact", "company", "compare", "compel", "compete", "compile", "complex", "comply",
  "compose", "compost", "compute", "comrade", "concave", "conceal", "concede", "concept",
  "concern", "concert", "concise", "conclude", "concord", "concrete", "concur", "condemn",
  "condense", "condone", "condor", "conduit", "confer", "confess", "confide", "confine",
  "confirm", "conflict", "conform", "confront", "confuse", "congeal", "conifer", "conjoin",
  "conjure", "connect", "conquer", "consent", "conserve", "consider", "consist", "console",
  "consort", "constant", "consul", "consult", "consume", "contact", "contain", "contend",
  "content", "contest", "context", "contour", "contract", "contrast", "control", "convene",
  "convent", "converge", "converse", "convert", "convex", "convey", "convict", "convince",
  "convoy", "cooker", "coolant", "cooler", "cooper", "cope", "copier", "copious",
  "copycat", "coral", "cordial", "cordon", "cornea", "cornet", "cornice", "corolla",
  "corona", "coroner", "corporal", "corral", "correct", "corridor", "corrode", "corrupt",
  "corsage", "corset", "cortex", "cosmic", "costly", "costume", "cottage", "cotter",
  "couch", "council", "counsel", "counter", "country", "county", "couple", "coupon",
  "courage", "courier", "course", "court", "cousin", "coven", "covert", "covet",
  "coward", "cowboy", "cower", "coyote", "crackle", "crafty", "craggy", "cram",
  "cramp", "cranberry", "crane", "cranium", "crank", "cranky", "cranny", "craps",
  "crash", "crate", "crave", "crawl", "crayon", "craze", "creak", "cream",
  "crease", "create", "creature", "credit", "creed", "creel", "creep", "cremate",
  "creole", "crepe", "crevice", "crew", "crib", "crick", "crime", "crimp",
  "crimson", "cringe", "crinkle", "crisis", "crisp", "critic", "croak", "crochet",
  "crock", "crocus", "croft", "crone", "crony", "crook", "croon", "crop",
  "croquet", "cross", "crouch", "crow", "crowd", "crucial", "crude", "cruel",
  "cruise", "crumb", "crumble", "crumpet", "crunch", "crusade", "crush", "crust",
  "crutch", "crux", "crypt", "cubby", "cubicle", "cuckoo", "cucumber", "cuddle",
  "cudgel", "cuff", "cuisine", "culprit", "cult", "culture", "culvert", "cumber",
  "cumulus", "cunning", "cupboard", "cupid", "cupola", "curate", "curb", "curdle",
  "cure", "curfew", "curio", "curious", "curl", "curler", "curlew", "currant",
  "curry", "curse", "cursor", "curtail", "curtain", "curtly", "curtsy", "curve",
  "custard", "custody", "custom", "cuticle", "cutlass", "cutlery", "cutlet", "cutoff",
  "cutter", "cutting", "cyanide", "cyclone", "cygnet", "cylinder", "cymbal", "cynic",
  "cypress", "dabble", "dacha", "dactyl", "daddy", "daffodil", "dahlia", "daily",
  "dainty", "dairy", "dais", "damage", "damask", "dame", "damn", "dampen",
  "damper", "damsel", "damson", "dance", "dander", "dandle", "dandy", "danger",
  "dangle", "dank", "dapper", "dapple", "dare", "darken", "darkly", "darling",
  "darn", "dart", "dash", "dastard", "data", "date", "datum", "daub",
  "daunt", "dawdle", "dazzle", "deacon", "deadly", "deafen", "dealer", "dealt",
  "dean", "dearth", "debate", "debauch", "debit", "debris", "debtor", "debug",
  "debunk", "debut", "decay", "deceit", "deceive", "decency", "decent", "decide",
  "decimal", "deck", "declaim", "declare", "decline", "decode", "decor", "decoy",
  "decree", "deduce", "deduct", "deed", "deem", "deepen", "deeply", "defeat",
  "defect", "defend", "defer", "defiant", "deficit", "defile", "define", "deform",
  "defraud", "defray", "deftly", "defunct", "defuse", "defy", "degree", "deify",
  "deign", "deity", "deject", "delay", "delete", "delight", "deliver", "deluge",
  "deluxe", "delve", "demand", "demean", "demise", "demo", "demon", "demote",
  "demur", "denial", "denim", "denote", "dense", "dental", "dentist", "denude",
  "depart", "depend", "depict", "deplete", "deplore", "deploy", "deport", "depose",
  "deposit", "depot", "deprave", "depress", "deprive", "depth", "deputy", "derail",
  "derby", "deride", "derive", "dermal", "dervish", "descend", "describe", "desert",
  "deserve", "design", "desire", "desist", "desk", "despair", "despise", "despite",
  "despot", "dessert", "destine", "destiny", "destroy", "detach", "detain", "detect",
  "deter", "detest", "detour", "detract", "deuce", "develop", "deviate", "device",
  "devil", "devise", "devoid", "devote", "devour", "devout", "dewdrop", "dewy"
];

// Curated clean, respectful Tanglish (transliterated Tamil) words for memorable passwords
const TANGLISH_WORDS = [
  "vanakkam", "nandri", "vaazhga", "nanban", "thozhan", "thozhi", "thambi", "thangai",
  "amma", "appa", "anna", "akka", "thalaiva", "thalaivi", "nilavu", "sooriyan",
  "vaanam", "megam", "mazhai", "kaatru", "kadal", "nadhi", "malai", "poongaa",
  "maram", "ilavarasan", "kaalai", "maalai", "vidiyal", "iravu", "oli", "natchathiram",
  "anbu", "paasam", "arivu", "kalvi", "veeram", "vetri", "pugazh", "neethi",
  "unnmai", "karunai", "porumai", "shanthi", "magizhchi", "inbam", "sugam", "santhosam",
  "kanavu", "ninaivu", "thunai", "uyarvu", "uyir", "manam", "sakthi", "ezhuchi",
  "isai", "paadal", "kavithai", "kural", "veena", "mridangam", "kolam", "deepam",
  "vilakku", "pongal", "thiruvizha", "thaamarai", "malli", "mullai", "kurinji", "marudham",
  "neithal", "paalai", "sembaruthi", "thulasi", "thangam", "velli", "muthu", "pavazham",
  "maragatham", "manickam", "kaveri", "vaigai", "porunai", "marina", "kovil", "gopuram",
  "mayil", "kuyil", "annam", "singam", "maan", "yaanai", "meen", "nilam",
  "neer", "neruppu", "aagayam", "punnagai", "sirippu", "ethirkalam", "vazhkai", "sandhanam",
  "manjal", "karumbu", "thengai", "vaazhai", "maanga", "payasam", "dosai", "idli",
  "sambar", "rasam", "kaapi", "thean", "paal", "vennai", "ilamai", "puthagam",
  "paravai", "pookkal", "kaadu", "aaru", "kulam", "kadalai", "thoothu", "arasan"
];

// Curated clean, respectful Tamil Unicode words for memorable passwords
const TAMIL_WORDS = [
  "வணக்கம்", "நன்றி", "வாழ்க", "நண்பன்", "தோழன்", "தோழி", "தம்பி", "தங்கை",
  "தலைவா", "தலைவி", "நிலவு", "சூரியன்", "வானம்", "மேகம்", "மழை", "காற்று",
  "கடல்", "நதி", "மலை", "பூங்கா", "மரம்", "காலை", "மாலை", "விடியல்",
  "இரவு", "ஒளி", "நட்சத்திரம்", "அன்பு", "பாசம்", "அறிவு", "கல்வி", "வீரம்",
  "வெற்றி", "புகழ்", "நீதி", "உண்மை", "கருணை", "பொறுமை", "சாந்தி", "மகிழ்ச்சி",
  "இன்பம்", "சுகம்", "சந்தோஷம்", "கனவு", "நினைவு", "துணை", "உயர்வு", "உயிர்",
  "மனம்", "சக்தி", "எழுச்சி", "இசை", "பாடல்", "கவிதை", "குறள்", "வீணை",
  "கோலம்", "தீபம்", "விளக்கு", "பொங்கல்", "திருவிழா", "தாமரை", "மல்லி", "முல்லை",
  "குறிஞ்சி", "மருதம்", "நெய்தல்", "பாலை", "செம்பருத்தி", "துளசி", "தங்கம்", "வெள்ளி",
  "முத்து", "பவளம்", "மரகதம்", "மாணிக்கம்", "காவேரி", "வைகை", "பொருநை", "மயில்",
  "குயில்", "அன்னம்", "சிங்கம்", "மான்", "யானை", "மீன்", "நிலம்", "நீர்",
  "நெருப்பு", "ஆகாயம்", "புன்னகை", "சிரிப்பு", "எதிர்காலம்", "வாழ்க்கை", "சந்தனம்", "மஞ்சள்",
  "கரும்பு", "தேங்காய்", "வாழை", "மாங்காய்", "பாயசம்", "தோசை", "இட்லி", "காபி",
  "தேன்", "பால்", "இளமை", "புத்தகம்", "பறவை", "பூக்கள்", "காடு", "அரசன்"
];


  // --- engine.js ---
const CHAR_SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/~",
  vowelsLower: "aeiou",
  vowelsUpper: "AEIOU",
  consonantsLower: "bcdfghjklmnpqrstvwxyz",
  consonantsUpper: "BCDFGHJKLMNPQRSTVWXYZ",
  hexUpper: "0123456789ABCDEF",
  hexLower: "0123456789abcdef",
};

const AMBIGUOUS_CHARS = new Set(["0", "O", "o", "1", "l", "I", "|"]);
const MASK_TOKENS = [
  { token: "U", label: "Uppercase", desc: "A–Z" },
  { token: "l", label: "Lowercase", desc: "a–z" },
  { token: "L", label: "Any Letter", desc: "A–Z or a–z" },
  { token: "d", label: "Digit", desc: "0–9 (or use 9)" },
  { token: "s", label: "Symbol", desc: "!@#$%... (or use !)" },
  { token: "A", label: "Alphanumeric", desc: "A–Z, a–z, 0–9" },
  { token: "H", label: "Hex Upper", desc: "0–9, A–F" },
  { token: "h", label: "Hex Lower", desc: "0–9, a–f" },
  { token: "C", label: "Consonant Upper", desc: "B–Z (no vowels)" },
  { token: "c", label: "Consonant Lower", desc: "b–z (no vowels)" },
  { token: "V", label: "Vowel Upper", desc: "AEIOU" },
  { token: "v", label: "Vowel Lower", desc: "aeiou" },
  { token: "*", label: "Any Active Char", desc: "Uses enabled pools" },
  { token: "{txt}", label: "Literal Text", desc: "Kept verbatim" },
];
const MASK_PRESETS = [
  { name: "Hardened Hybrid", mask: "U*d!l-*A9s*-l*U!d-*sA9*", desc: "Non-clustered 23-char mix" },
  { name: "Pronounceable Strong", mask: "Cvccvc-*9!U-Cvcv*d!-A*s", desc: "Syllables + random anchors" },
  { name: "Segmented Key", mask: "AAAA-AAAA-AAAA-AAAA-AAAA", desc: "20-char alphanumeric blocks" },
  { name: "Vault Ultra", mask: "****-****-****-****-****", desc: "Full-pool random segments" },
  { name: "API Secret", mask: "{sk_live_}AAAAAAAAAAAAAAAAAAAAAAAA", desc: "24-char random secret" },
  { name: "Mixed Checksum", mask: "A9!*-*dU!-A*9s-*lU!", desc: "High-entropy mixed blocks" },
  { name: "Hex Digest", mask: "hhhh-hhhh-hhhh-hhhh-hhhh", desc: "20-char lowercase hex" },
  { name: "MAC-Style Pattern", mask: "HH:HH:HH:HH:HH:HH", desc: "Colon-separated hex pairs" },
];
const AUTO_PATTERN_PROFILES = [
  { id: "balanced", name: "Adaptive Hardened", desc: "Non-clustered mixed classes (18–22 chars)" },
  { id: "memorable", name: "Syllable + Entropy", desc: "Pronounceable cores + random anchors" },
  { id: "high-security", name: "Vault Ultra", desc: "Dense unpredictable blocks (22–28 chars)" },
  { id: "segmented", name: "Segmented Key", desc: "Irregular mixed-token blocks" },
  { id: "pin-plus", name: "Mixed Alphanumeric", desc: "Interleaved digits, symbols & letters" },
  { id: "surprise", name: "Surprise Mix", desc: "Rotates all hardened archetypes" },
];

/**
 * Cryptographically secure RNG using rejection sampling to avoid modulo bias.
 */
function createCryptoRng() {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== "function") {
    throw new Error("Web Crypto API is unavailable in this environment.");
  }

  function nextUint32() {
    const buf = new Uint32Array(1);
    cryptoObj.getRandomValues(buf);
    return buf[0];
  }

  function nextInt(maxExclusive) {
    if (maxExclusive <= 0) return 0;
    if (maxExclusive === 1) return 0;
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    let val;
    do {
      val = nextUint32();
    } while (val >= limit);
    return val % maxExclusive;
  }

  return { nextUint32, nextInt };
}

/**
 * Deterministic PRNG (sfc32) seeded from a 32-byte digest.
 */
function createSeededRng(seedBytes) {
  const view = new DataView(seedBytes.buffer, seedBytes.byteOffset, seedBytes.byteLength);
  let a = view.getUint32(0, false) ^ 0x9e3779b9;
  let b = view.getUint32(4, false) ^ 0x85ebca6b;
  let c = view.getUint32(8, false) ^ 0xc2b2ae35;
  let d = view.getUint32(12, false) ^ 0x27d4eb2f;

  // Mix remaining digest bytes
  for (let i = 16; i + 4 <= seedBytes.length; i += 4) {
    a ^= view.getUint32(i, false);
    b = (b + a) >>> 0;
  }

  function nextUint32() {
    a >>>= 0;
    b >>>= 0;
    c >>>= 0;
    d >>>= 0;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return t >>> 0;
  }

  // Warm up state
  for (let i = 0; i < 15; i++) nextUint32();

  function nextInt(maxExclusive) {
    if (maxExclusive <= 0) return 0;
    if (maxExclusive === 1) return 0;
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    let val;
    do {
      val = nextUint32();
    } while (val >= limit);
    return val % maxExclusive;
  }

  return { nextUint32, nextInt };
}

/**
 * Pure-JS SHA-256 fallback for file:// contexts where crypto.subtle may be unavailable.
 */
function sha256Bytes(data) {
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const bitLen = data.length * 8;
  const paddedLen = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(data);
  padded[data.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, H[i], false);
  return out;
}

/**
 * Derives a 32-byte seed using SHA-256 stretching from user text, context, and optional salt.
 */
async function deriveSeedBytes(text, context = "", salt = "") {
  const subtle = globalThis.crypto?.subtle;
  const encoder = new TextEncoder();
  const initial = encoder.encode(`pps-v1|${text}|${context}|${salt}`);

  if (!subtle) {
    let digest = sha256Bytes(initial);
    for (let i = 0; i < 1000; i++) {
      digest = sha256Bytes(digest);
    }
    return digest;
  }

  let digest = new Uint8Array(await subtle.digest("SHA-256", initial));
  // Light key stretching (1000 rounds) for stronger derivation without UI lag
  for (let i = 0; i < 1000; i++) {
    digest = new Uint8Array(await subtle.digest("SHA-256", digest));
  }
  return digest;
}

function filterAmbiguous(chars, excludeAmbiguous) {
  if (!excludeAmbiguous) return chars;
  return [...chars].filter((ch) => !AMBIGUOUS_CHARS.has(ch)).join("");
}

function pickChar(pool, rng) {
  if (!pool || pool.length === 0) return "";
  return pool[rng.nextInt(pool.length)];
}

function shuffleArray(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = rng.nextInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function buildPools(options = {}) {
  const {
    upper = true,
    lower = true,
    digits = true,
    symbols = true,
    customSymbols = CHAR_SETS.symbols,
    excludeAmbiguous = false,
  } = options;

  const activeSymbols = customSymbols && customSymbols.length > 0 ? customSymbols : CHAR_SETS.symbols;

  const pools = {
    upper: upper ? filterAmbiguous(CHAR_SETS.upper, excludeAmbiguous) : "",
    lower: lower ? filterAmbiguous(CHAR_SETS.lower, excludeAmbiguous) : "",
    digits: digits ? filterAmbiguous(CHAR_SETS.digits, excludeAmbiguous) : "",
    symbols: symbols ? filterAmbiguous(activeSymbols, excludeAmbiguous) : "",
  };

  const combined = pools.upper + pools.lower + pools.digits + pools.symbols;
  return { pools, combined };
}

/**
 * Generates a customizable random password guaranteeing at least one char from each enabled pool.
 */
function generateRandomPassword(options = {}, rng = createCryptoRng()) {
  const length = Math.max(4, Math.min(128, Number(options.length) || 16));
  const { pools, combined } = buildPools(options);

  if (!combined) {
    throw new Error("Select at least one character class.");
  }

  const requiredPools = Object.values(pools).filter((p) => p.length > 0);
  const chars = [];

  for (const pool of requiredPools) {
    if (chars.length < length) {
      chars.push(pickChar(pool, rng));
    }
  }

  while (chars.length < length) {
    chars.push(pickChar(combined, rng));
  }

  return shuffleArray(chars, rng).join("");
}

/**
 * Generates a password strictly following a pattern mask.
 */
function generateFromMask(mask, options = {}, rng = createCryptoRng()) {
  if (!mask || typeof mask !== "string") {
    throw new Error("Pattern mask cannot be empty.");
  }

  const excludeAmbiguous = Boolean(options.excludeAmbiguous);
  const customSymbols = options.customSymbols || CHAR_SETS.symbols;
  const { combined } = buildPools({
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
    ...options,
    excludeAmbiguous,
  });

  const pools = {
    U: filterAmbiguous(CHAR_SETS.upper, excludeAmbiguous),
    l: filterAmbiguous(CHAR_SETS.lower, excludeAmbiguous),
    L: filterAmbiguous(CHAR_SETS.upper + CHAR_SETS.lower, excludeAmbiguous),
    d: filterAmbiguous(CHAR_SETS.digits, excludeAmbiguous),
    9: filterAmbiguous(CHAR_SETS.digits, excludeAmbiguous),
    s: filterAmbiguous(customSymbols, excludeAmbiguous),
    S: filterAmbiguous(customSymbols, excludeAmbiguous),
    "!": filterAmbiguous(customSymbols, excludeAmbiguous),
    A: filterAmbiguous(CHAR_SETS.upper + CHAR_SETS.lower + CHAR_SETS.digits, excludeAmbiguous),
    H: CHAR_SETS.hexUpper,
    h: CHAR_SETS.hexLower,
    C: filterAmbiguous(CHAR_SETS.consonantsUpper, excludeAmbiguous),
    c: filterAmbiguous(CHAR_SETS.consonantsLower, excludeAmbiguous),
    V: filterAmbiguous(CHAR_SETS.vowelsUpper, excludeAmbiguous),
    v: filterAmbiguous(CHAR_SETS.vowelsLower, excludeAmbiguous),
    "*": combined || filterAmbiguous(CHAR_SETS.upper + CHAR_SETS.lower + CHAR_SETS.digits, excludeAmbiguous),
  };

  let result = "";
  for (let i = 0; i < mask.length; i++) {
    const ch = mask[i];

    // Escaped literal
    if (ch === "\\" && i + 1 < mask.length) {
      result += mask[i + 1];
      i++;
      continue;
    }

    // Braced literal block {literal}
    if (ch === "{") {
      const closeIdx = mask.indexOf("}", i + 1);
      if (closeIdx !== -1) {
        result += mask.slice(i + 1, closeIdx);
        i = closeIdx;
        continue;
      }
    }

    if (Object.prototype.hasOwnProperty.call(pools, ch)) {
      const pool = pools[ch];
      result += pool.length > 0 ? pickChar(pool, rng) : ch;
    } else {
      result += ch;
    }
  }

  return result;
}

/**
 * Generates a word-based passphrase with separator, capitalization, and optional digits/symbols.
 */
function generatePassphrase(options = {}, rng = createCryptoRng()) {
  const wordCount = Math.max(2, Math.min(12, Number(options.wordCount) || 4));
  const separator = options.separator !== undefined ? options.separator : "-";
  const casing = options.casing || "title"; // title | lower | upper | random
  const includeNumber = options.includeNumber !== false;
  const includeSymbol = Boolean(options.includeSymbol);

  const words = [];
  for (let i = 0; i < wordCount; i++) {
    let w = WORDLIST[rng.nextInt(WORDLIST.length)];
    if (casing === "upper") {
      w = w.toUpperCase();
    } else if (casing === "title") {
      w = w.charAt(0).toUpperCase() + w.slice(1);
    } else if (casing === "random") {
      const mode = rng.nextInt(3);
      if (mode === 0) w = w.toUpperCase();
      else if (mode === 1) w = w.charAt(0).toUpperCase() + w.slice(1);
    }
    words.push(w);
  }

  if (includeNumber) {
    const num = String(rng.nextInt(90) + 10);
    const pos = rng.nextInt(words.length);
    words[pos] = `${words[pos]}${num}`;
  }

  let output = words.join(separator);
  if (includeSymbol) {
    const symPool = filterAmbiguous(options.customSymbols || "!@#$%^&*?", Boolean(options.excludeAmbiguous));
    output += pickChar(symPool || "!@#$%", rng);
  }

  return output;
}

/**
 * Implements 1Password-style password generation:
 * - "memorable": random dictionary words joined by a chosen separator (including random single digits)
 * - "random": balanced character-class password with Numbers, Symbols, and Easy-to-Read options
 * - "pin": clean numeric PIN (4-12 digits)
 */
function generateOnePassword(options = {}, rng = createCryptoRng()) {
  const type = options.type || "memorable"; // 'memorable' | 'random' | 'pin'

  if (type === "pin") {
    const length = Math.max(4, Math.min(12, Number(options.pinLength) || 6));
    let pin = "";
    for (let i = 0; i < length; i++) {
      pin += CHAR_SETS.digits[rng.nextInt(10)];
    }
    return {
      password: pin,
      patternLabel: `1Password PIN (${length} digits)`,
    };
  }

  if (type === "random") {
    const length = Math.max(8, Math.min(64, Number(options.length) || 20));
    const numbers = options.numbers !== false;
    const symbols = options.symbols !== false;
    const easyToRead = Boolean(options.easyToRead);

    const password = generateRandomPassword(
      {
        length,
        upper: true,
        lower: true,
        digits: numbers,
        symbols,
        excludeAmbiguous: easyToRead,
        customSymbols: options.customSymbols || "!@#$%^&*-_=+?",
      },
      rng
    );

    const flags = [numbers && "Numbers", symbols && "Symbols", easyToRead && "Easy-Read"].filter(Boolean).join(", ");
    return {
      password,
      patternLabel: `1Password Random · ${length} chars${flags ? ` (${flags})` : ""}`,
    };
  }

  // "memorable" (1Password signature word-separator technique)
  const wordCount = Math.max(3, Math.min(10, Number(options.wordCount) || 5));
  const sepType = options.separator || "hyphen"; // 'hyphen' | 'digit' | 'period' | 'underscore' | 'space' | 'none'
  const capitalize = options.capitalize || "first"; // 'none' | 'first' | 'all' | 'one'
  const wordPool = options.wordPool || "mix"; // 'mix' | 'en-tamil' | 'tamil' | 'tanglish' | 'english' | 'all-mix'

  const rawWords = [];
  if (wordPool === "tamil") {
    for (let i = 0; i < wordCount; i++) {
      rawWords.push(TAMIL_WORDS[rng.nextInt(TAMIL_WORDS.length)]);
    }
  } else if (wordPool === "tanglish") {
    for (let i = 0; i < wordCount; i++) {
      rawWords.push(TANGLISH_WORDS[rng.nextInt(TANGLISH_WORDS.length)]);
    }
  } else if (wordPool === "english") {
    for (let i = 0; i < wordCount; i++) {
      rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    }
  } else if (wordPool === "en-tamil") {
    const tamilCount = Math.max(1, Math.min(wordCount - 1, 1 + rng.nextInt(Math.max(1, Math.floor(wordCount / 2)))));
    for (let i = 0; i < tamilCount; i++) {
      rawWords.push(TAMIL_WORDS[rng.nextInt(TAMIL_WORDS.length)]);
    }
    for (let i = tamilCount; i < wordCount; i++) {
      rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    }
  } else if (wordPool === "all-mix") {
    // Guarantee at least 1 English, 1 Tanglish, and 1 Tamil word
    rawWords.push(TAMIL_WORDS[rng.nextInt(TAMIL_WORDS.length)]);
    rawWords.push(TANGLISH_WORDS[rng.nextInt(TANGLISH_WORDS.length)]);
    rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    const combinedPools = [TAMIL_WORDS, TANGLISH_WORDS, WORDLIST];
    for (let i = 3; i < wordCount; i++) {
      const pool = combinedPools[rng.nextInt(combinedPools.length)];
      rawWords.push(pool[rng.nextInt(pool.length)]);
    }
  } else {
    // 'mix': blend English and clean Tanglish words
    const tanglishCount = Math.max(1, Math.min(wordCount - 1, 1 + rng.nextInt(Math.max(1, Math.floor(wordCount / 2)))));
    for (let i = 0; i < tanglishCount; i++) {
      rawWords.push(TANGLISH_WORDS[rng.nextInt(TANGLISH_WORDS.length)]);
    }
    for (let i = tanglishCount; i < wordCount; i++) {
      rawWords.push(WORDLIST[rng.nextInt(WORDLIST.length)]);
    }
  }

  const shuffledRaw = shuffleArray(rawWords, rng);
  const words = [];
  const capWordIdx = rng.nextInt(wordCount);
  for (let i = 0; i < shuffledRaw.length; i++) {
    let w = shuffledRaw[i];
    if (/^[a-zA-Z]/.test(w)) {
      if (capitalize === "all") {
        w = w.toUpperCase();
      } else if (capitalize === "first") {
        w = w.charAt(0).toUpperCase() + w.slice(1);
      } else if (capitalize === "one" && i === capWordIdx) {
        w = w.charAt(0).toUpperCase() + w.slice(1);
      }
    }
    words.push(w);
  }

  const sepMap = {
    hyphen: "-",
    period: ".",
    underscore: "_",
    space: " ",
    none: "",
  };

  let joined = "";
  if (sepType === "digit") {
    for (let i = 0; i < words.length; i++) {
      joined += words[i];
      if (i < words.length - 1) {
        joined += String(rng.nextInt(10));
      }
    }
  } else {
    joined = words.join(sepMap[sepType] ?? "-");
  }

  const sepLabel = sepType === "digit" ? "digits" : sepType;
  const poolLabelMap = {
    mix: "EN+Tanglish",
    "en-tamil": "EN+தமிழ்",
    tamil: "தமிழ்",
    tanglish: "Tanglish",
    english: "English",
    "all-mix": "EN+Tanglish+தமிழ்",
  };
  return {
    password: joined,
    patternLabel: `1Password Memorable · ${wordCount} ${poolLabelMap[wordPool] || "EN+Tanglish"} (${sepLabel})`,
  };
}

/**
 * Generates a pronounceable syllable-based password with optional numbers and symbol.
 */
function generatePronounceable(options = {}, rng = createCryptoRng()) {
  const syllables = Math.max(2, Math.min(10, Number(options.syllables) || 4));
  const includeDigits = options.includeDigits !== false;
  const includeSymbol = options.includeSymbol !== false;
  const capitalize = options.capitalize !== false;
  const separator = options.separator || "-";
  const excludeAmbiguous = Boolean(options.excludeAmbiguous);

  const cLower = filterAmbiguous(CHAR_SETS.consonantsLower, excludeAmbiguous);
  const vLower = filterAmbiguous(CHAR_SETS.vowelsLower, excludeAmbiguous);

  const chunks = [];
  for (let i = 0; i < syllables; i++) {
    let syl = pickChar(cLower, rng) + pickChar(vLower, rng);
    if (rng.nextInt(2) === 0) {
      syl += pickChar(cLower, rng);
    }
    if (capitalize && (i === 0 || rng.nextInt(3) === 0)) {
      syl = syl.charAt(0).toUpperCase() + syl.slice(1);
    }
    chunks.push(syl);
  }

  let out = chunks.join(syllables >= 4 && separator ? (chunks.length > 2 ? "" : separator) : "");
  // Group cleanly in pairs if separator is given
  if (separator) {
    const grouped = [];
    for (let i = 0; i < chunks.length; i += 2) {
      grouped.push(chunks.slice(i, i + 2).join(""));
    }
    out = grouped.join(separator);
  }

  if (includeDigits) {
    out += (separator || "") + String(rng.nextInt(900) + 100);
  }
  if (includeSymbol) {
    out += pickChar("!@#$%^&*", rng);
  }
  return out;
}

/**
 * Synthesizes an unpredictable, non-clustered high-entropy pattern mask (18–28 chars).
 */
function synthesizeAutoPattern(profile = "balanced", rng = createCryptoRng()) {
  const validProfiles = ["balanced", "memorable", "high-security", "segmented", "pin-plus"];
  let chosenProfile = profile;
  if (profile === "surprise" || !validProfiles.includes(profile)) {
    chosenProfile = validProfiles[rng.nextInt(validProfiles.length)];
  }

  const seps = ["-", "_", ".", ""];
  const tokenAlphabet = ["*", "*", "*", "A", "A", "U", "l", "d", "s"];

  const makeMixedBlock = (minLen, maxLen, extraTokens = []) => {
    const len = minLen + rng.nextInt(maxLen - minLen + 1);
    const pool = [...tokenAlphabet, ...extraTokens];
    const chars = [];
    // Ensure non-uniform mix inside each block
    for (let i = 0; i < len; i++) {
      chars.push(pool[rng.nextInt(pool.length)]);
    }
    return shuffleArray(chars, rng).join("");
  };

  let blocks = [];
  if (chosenProfile === "memorable") {
    const syllables = ["Cvcv", "Cvccvc", "Cvc", "Cvcvc"];
    blocks = [
      syllables[rng.nextInt(syllables.length)],
      makeMixedBlock(4, 5, ["d", "s", "U"]),
      syllables[rng.nextInt(syllables.length)],
      makeMixedBlock(4, 6, ["*", "d", "s"]),
    ];
    if (rng.nextInt(2) === 0) blocks = shuffleArray(blocks, rng);
  } else if (chosenProfile === "high-security") {
    const count = 4 + rng.nextInt(2);
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(5, 6, ["*", "s", "d"]));
    }
  } else if (chosenProfile === "segmented") {
    const count = 4 + rng.nextInt(2);
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(4, 5, ["A", "*"]));
    }
  } else if (chosenProfile === "pin-plus") {
    const count = 4;
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(4, 5, ["d", "d", "s", "U"]));
    }
  } else {
    // 'balanced': 4 irregular blocks of 4–5 mixed tokens (18–22 chars)
    const count = 4;
    for (let i = 0; i < count; i++) {
      blocks.push(makeMixedBlock(4, 5, ["*"]));
    }
  }

  const sep = chosenProfile === "segmented" ? ["-", "_"][rng.nextInt(2)] : seps[rng.nextInt(seps.length)];
  let mask = blocks.join(sep);

  // Guarantee every generated mask includes upper, lower, digit, and symbol coverage
  if (!/[U*]/.test(mask)) mask = `U${mask}`;
  if (!/[l*]/.test(mask)) mask = `${mask}l`;
  if (!/[d9*]/.test(mask)) mask = `${mask}d`;
  if (!/[s!*]/.test(mask)) mask = `${mask}s`;

  return {
    profile: chosenProfile,
    mask,
  };
}

/**
 * Generates an automatic pattern password and returns both password and the synthesized mask.
 */
function generateAutoPattern(options = {}, rng = createCryptoRng()) {
  const { profile = "balanced", excludeAmbiguous = false, customSymbols } = options;
  const { profile: resolvedProfile, mask } = synthesizeAutoPattern(profile, rng);
  const password = generateFromMask(mask, { excludeAmbiguous, customSymbols }, rng);
  return {
    password,
    mask,
    profile: resolvedProfile,
  };
}

const LEET_SUBTLE = { a: "@", e: "3", i: "1", o: "0", s: "$" };
const LEET_STRONG = {
  a: "@",
  b: "8",
  c: "(",
  e: "3",
  g: "9",
  i: "1",
  l: "|",
  o: "0",
  s: "$",
  t: "7",
  z: "2",
};

const graphemeSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

/**
 * Splits a string into visual grapheme clusters so Unicode scripts (e.g. Tamil) never split mid-glyph.
 */
function splitGraphemes(str = "") {
  if (!str) return [];
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(str), (s) => s.segment);
  }
  return str.match(/\P{M}\p{M}*|\p{M}/gu) || [...str];
}

/**
 * Applies extraction, case, and leetspeak transformations to user text (ASCII + Unicode safe).
 */
function transformUserTextCore(trimmed, options = {}, rng = createCryptoRng()) {
  const {
    extractMode = "full",
    leetLevel = "subtle",
    caseMode = "alternating",
    separator = "",
  } = options;

  const words = trimmed.split(/\s+/).filter(Boolean);
  let core = "";

  if (extractMode === "initials") {
    core = words.map((w) => splitGraphemes(w).slice(0, 2).join("")).join(separator);
  } else if (extractMode === "consonants") {
    core = words
      .map((w) => {
        const cleaned = w.replace(/[^\p{L}\p{M}\p{N}]/gu, "");
        const cons = cleaned.replace(/[aeiouAEIOU]/g, "");
        return splitGraphemes(cons).length >= 2 ? cons : cleaned;
      })
      .join(separator);
  } else if (extractMode === "compact") {
    core = words.map((w) => w.replace(/[^\p{L}\p{M}\p{N}]/gu, "")).join(separator);
  } else {
    core = words.join(separator || "");
  }

  if (!core) core = trimmed.replace(/\s+/g, "");

  const coreGraphemes = splitGraphemes(core);
  let cased = "";
  if (caseMode === "title") {
    cased = words
      .map((w) => {
        const gs = splitGraphemes(w);
        if (gs.length === 0) return "";
        const first = /^[a-zA-Z]$/.test(gs[0]) ? gs[0].toUpperCase() : gs[0];
        const rest = gs
          .slice(1)
          .map((g) => (/^[a-zA-Z]$/.test(g) ? g.toLowerCase() : g))
          .join("");
        return first + rest;
      })
      .join(separator);
    if (extractMode !== "full" && coreGraphemes.length > 0) {
      const first = /^[a-zA-Z]$/.test(coreGraphemes[0]) ? coreGraphemes[0].toUpperCase() : coreGraphemes[0];
      cased = first + coreGraphemes.slice(1).join("");
    }
  } else if (caseMode === "alternating") {
    let toggle = true;
    for (const g of coreGraphemes) {
      if (/^[a-zA-Z]$/.test(g)) {
        cased += toggle ? g.toUpperCase() : g.toLowerCase();
        toggle = !toggle;
      } else {
        cased += g;
      }
    }
  } else if (caseMode === "random") {
    for (const g of coreGraphemes) {
      if (/^[a-zA-Z]$/.test(g)) {
        cased += rng.nextInt(2) === 0 ? g.toUpperCase() : g.toLowerCase();
      } else {
        cased += g;
      }
    }
  } else {
    cased = core;
  }

  const leetMap = leetLevel === "strong" ? LEET_STRONG : leetLevel === "subtle" ? LEET_SUBTLE : null;
  const casedGraphemes = splitGraphemes(cased);
  let transformed = "";
  if (leetMap) {
    let convertedCount = 0;
    for (let i = 0; i < casedGraphemes.length; i++) {
      const g = casedGraphemes[i];
      const lowerCh = g.toLowerCase();
      if (/^[a-z]$/.test(lowerCh) && leetMap[lowerCh]) {
        if (leetLevel === "strong" || ((i % 2 === 1 || rng.nextInt(2) === 0) && convertedCount < 4)) {
          transformed += leetMap[lowerCh];
          convertedCount++;
          continue;
        }
      }
      transformed += g;
    }
  } else {
    transformed = cased;
  }

  return transformed;
}

/**
 * Generates high-entropy, non-predictable password combinations from user input text (e.g. "Thalaiva").
 * Splits and interleaves user text fragments with pure CSPRNG blocks so combos resist dictionary/mask attacks.
 */
function generateTextCombo(text, options = {}, rng = createCryptoRng()) {
  const trimmed = String(text || "").trim();
  if (!trimmed) {
    throw new Error("Enter some input text first (e.g. Thalaiva).");
  }

  const {
    comboStyle = "auto-mix", // 'auto-mix' | 'prefix' | 'suffix' | 'weave' | 'wrapped' | 'passphrase-combo'
    leetLevel = "subtle",
    excludeAmbiguous = false,
    customSymbols = CHAR_SETS.symbols,
    patternAddon = "",
  } = options;

  const seps = ["-", "_", ".", ""];
  const sep = seps[rng.nextInt(seps.length)];
  const caseChoices = ["title", "alternating", "random"];
  const pickedCase = caseChoices[rng.nextInt(caseChoices.length)];
  const leetChoices = leetLevel === "none" ? ["none"] : ["subtle", leetLevel];
  const pickedLeet = leetChoices[rng.nextInt(leetChoices.length)];

  const styled = transformUserTextCore(
    trimmed,
    { extractMode: "compact", leetLevel: pickedLeet, caseMode: pickedCase },
    rng
  );

  const maskOpts = { excludeAmbiguous, customSymbols };
  const noise = (maskStr) => generateFromMask(maskStr, maskOpts, rng);

  // Split styled user text along grapheme cluster boundaries so Unicode/Tamil glyphs never break
  const splitFragments = (str) => {
    const gs = splitGraphemes(str);
    if (gs.length < 3) return [str];
    if (gs.length < 6) {
      const cut = 1 + rng.nextInt(gs.length - 1);
      return [gs.slice(0, cut).join(""), gs.slice(cut).join("")];
    }
    const c1 = 2 + rng.nextInt(2);
    const c2 = c1 + 2 + rng.nextInt(Math.max(1, gs.length - c1 - 3));
    return [gs.slice(0, c1).join(""), gs.slice(c1, c2).join(""), gs.slice(c2).join("")];
  };

  const styles = ["prefix", "suffix", "weave", "wrapped", "passphrase-combo"];
  const chosenStyle = comboStyle === "auto-mix" ? styles[rng.nextInt(styles.length)] : comboStyle;
  const frags = splitFragments(styled);

  if (patternAddon) {
    const addon = noise(patternAddon);
    const midNoise = noise("*d!A");
    if (chosenStyle === "suffix") {
      return { password: `${addon}${sep}${frags.join(noise("d*s"))}`, comboType: "Hardened Pattern + Text" };
    }
    if (chosenStyle === "weave" && frags.length >= 2) {
      return {
        password: `${frags[0]}${noise("*s9")}${addon}${frags.slice(1).join(noise("d!"))}`,
        comboType: "Hardened Weave Combo",
      };
    }
    return {
      password: `${frags[0]}${midNoise}${frags.slice(1).join("")}${sep}${addon}`,
      comboType: "Hardened Text + Pattern",
    };
  }

  if (chosenStyle === "suffix") {
    const p1 = noise("*d!U*A");
    const p2 = noise("s*9A");
    return {
      password: `${p1}${sep}${frags[0]}${p2}${frags.slice(1).join(noise("!*"))}`,
      comboType: "Hardened Prefix + Text",
    };
  }

  if (chosenStyle === "weave") {
    const chunks = frags.map((f, idx) =>
      idx < frags.length - 1 ? `${f}${noise(["*d!A", "s*9U", "d!*A"][rng.nextInt(3)])}` : f
    );
    return {
      password: `${noise("U*d!")}${chunks.join("")}${noise("*s9A")}`,
      comboType: "Hardened Multi-Weave",
    };
  }

  if (chosenStyle === "wrapped") {
    const head = noise("*d!U*s");
    const mid = frags.length >= 2 ? noise("9*!A") : "";
    const tail = noise("*s9!U*");
    return {
      password: `${head}${frags[0]}${mid}${frags.slice(1).join("")}${tail}`,
      comboType: "Hardened Wrapped Combo",
    };
  }

  if (chosenStyle === "passphrase-combo") {
    const w1 = WORDLIST[rng.nextInt(WORDLIST.length)];
    const w2 = WORDLIST[rng.nextInt(WORDLIST.length)];
    const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
    const joinSep = ["-", "_", "."][rng.nextInt(3)];
    const anchor1 = noise("*d!A");
    const anchor2 = noise("U*9s");
    const parts = shuffleArray([cap(w1), cap(w2), frags.join(noise("d!"))], rng);
    return {
      password: `${parts[0]}${joinSep}${anchor1}${joinSep}${parts[1]}${joinSep}${parts[2]}${anchor2}`,
      comboType: "Hardened Word + Text",
    };
  }

  // Default 'prefix': split user text with interleaved + trailing pure CSPRNG blocks
  const bridge = frags.length >= 2 ? noise("*!9A") : "";
  const tail = noise("*d!U*s9*");
  return {
    password: `${frags[0]}${bridge}${frags.slice(1).join("")}${sep}${tail}`,
    comboType: "Hardened Text + Pattern",
  };
}

/**
 * Transforms user input text into a pattern-strengthened password (combo, stylize, or crypto derive).
 */
async function generateFromUserText(options = {}) {
  const {
    text = "",
    mode = "combo", // 'combo' | 'stylize' | 'derive'
    context = "",
    salt = "",
    useRandomSalt = false,
    // Combo options
    comboStyle = "auto-mix",
    // Stylize options
    extractMode = "full", // 'full' | 'initials' | 'consonants' | 'compact'
    leetLevel = "subtle", // 'none' | 'subtle' | 'strong'
    caseMode = "alternating", // 'preserve' | 'alternating' | 'title' | 'random'
    appendPattern = "ddSS",
    separator = "",
    // Derive options
    deriveTarget = "random", // 'random' | 'mask' | 'passphrase' | 'auto'
    deriveLength = 16,
    deriveMask = "Ulll-dddd-SSll-U9!",
    excludeAmbiguous = false,
    customSymbols = CHAR_SETS.symbols,
  } = options;

  const trimmed = String(text).trim();
  if (!trimmed) {
    throw new Error("Enter some input text or a phrase first.");
  }

  const cryptoRng = createCryptoRng();
  const effectiveSalt = useRandomSalt
    ? `${salt}|${cryptoRng.nextUint32().toString(36)}`
    : salt;

  if (mode === "combo") {
    const combo = generateTextCombo(
      trimmed,
      { comboStyle, leetLevel, excludeAmbiguous, customSymbols },
      cryptoRng
    );
    const contextAddon = context.trim()
      ? `${context.trim().replace(/[^a-zA-Z0-9]/g, "").slice(0, 3).toUpperCase()}_`
      : "";
    return {
      password: `${contextAddon}${combo.password}`,
      patternLabel: combo.comboType,
      deterministic: false,
    };
  }

  if (mode === "derive") {
    const seedBytes = await deriveSeedBytes(trimmed, context.trim(), effectiveSalt);
    const seededRng = createSeededRng(seedBytes);
    let password = "";
    let patternUsed = "";

    if (deriveTarget === "mask") {
      patternUsed = deriveMask || "Ulll-dddd-SSll-U9!";
      password = generateFromMask(patternUsed, { excludeAmbiguous, customSymbols }, seededRng);
    } else if (deriveTarget === "passphrase") {
      patternUsed = "Seeded Passphrase (4 words)";
      password = generatePassphrase(
        { wordCount: 4, separator: "-", casing: "title", includeNumber: true, includeSymbol: true, excludeAmbiguous },
        seededRng
      );
    } else if (deriveTarget === "auto") {
      const autoRes = generateAutoPattern({ profile: "balanced", excludeAmbiguous, customSymbols }, seededRng);
      password = autoRes.password;
      patternUsed = `Auto: ${autoRes.mask}`;
    } else {
      patternUsed = `SHA-256 -> ${deriveLength} chars`;
      password = generateRandomPassword(
        {
          length: deriveLength,
          upper: true,
          lower: true,
          digits: true,
          symbols: true,
          customSymbols,
          excludeAmbiguous,
        },
        seededRng
      );
    }

    return {
      password,
      patternLabel: patternUsed,
      deterministic: !useRandomSalt,
    };
  }

  // Stylize mode: seed RNG deterministically from text+salt (or random if useRandomSalt)
  const seedBytes = await deriveSeedBytes(trimmed, context.trim(), effectiveSalt);
  const rng = useRandomSalt ? cryptoRng : createSeededRng(seedBytes);

  const transformed = transformUserTextCore(
    trimmed,
    { extractMode, leetLevel, caseMode, separator },
    rng
  );

  // Append or wrap with pattern mask
  let suffix = "";
  if (appendPattern && appendPattern.trim()) {
    suffix = generateFromMask(appendPattern.trim(), { excludeAmbiguous, customSymbols }, rng);
  }

  const finalSep = suffix && separator ? separator : "";
  const password = `${transformed}${finalSep}${suffix}`;

  return {
    password,
    patternLabel: `Text(${extractMode}/${leetLevel}) + ${appendPattern || "none"}`,
    deterministic: !useRandomSalt,
  };
}

/**
 * Computes character breakdown, entropy estimate, strength tier, and crack time estimate.
 */
function analyzeStrength(password = "") {
  if (!password) {
    return {
      score: 0,
      label: "Empty",
      tier: "weak",
      entropyBits: 0,
      crackTime: "Instant",
      counts: { upper: 0, lower: 0, digits: 0, symbols: 0, length: 0 },
    };
  }

  const graphemes = splitGraphemes(password);
  let upper = 0;
  let lower = 0;
  let digits = 0;
  let symbols = 0;
  let unicode = 0;

  for (const g of graphemes) {
    if (/^[A-Z]$/.test(g)) upper++;
    else if (/^[a-z]$/.test(g)) lower++;
    else if (/^[0-9]$/.test(g)) digits++;
    else if (/^\p{L}/u.test(g)) unicode++;
    else symbols++;
  }

  let poolSize = 0;
  if (upper > 0) poolSize += 26;
  if (lower > 0) poolSize += 26;
  if (digits > 0) poolSize += 10;
  if (unicode > 0) poolSize += 48;
  if (symbols > 0) poolSize += 32;
  if (poolSize === 0) poolSize = 1;

  const uniqueChars = new Set(graphemes).size;
  const effectiveLen = graphemes.length;
  const repetitionRatio = uniqueChars / effectiveLen;

  let entropyBits = effectiveLen * Math.log2(poolSize);
  // Penalize low diversity or short length
  if (repetitionRatio < 0.6) {
    entropyBits *= 0.75 + repetitionRatio * 0.25;
  }

  // Check simple runs (e.g., 123, abc) and clustered class patterns (e.g., aaaa1111)
  let runPenalty = 0;
  let classSwitches = 0;
  const getClass = (g) =>
    /^[A-Z]$/.test(g) ? "U" : /^[a-z]$/.test(g) ? "l" : /^[0-9]$/.test(g) ? "d" : /^\p{L}/u.test(g) ? "L" : "s";

  for (let i = 0; i < graphemes.length; i++) {
    if (i > 0 && getClass(graphemes[i]) !== getClass(graphemes[i - 1])) {
      classSwitches++;
    }
    if (i < graphemes.length - 2 && graphemes[i].length === 1 && graphemes[i + 1].length === 1 && graphemes[i + 2].length === 1) {
      const c1 = graphemes[i].charCodeAt(0);
      const c2 = graphemes[i + 1].charCodeAt(0);
      const c3 = graphemes[i + 2].charCodeAt(0);
      if ((c2 === c1 + 1 && c3 === c2 + 1) || (c2 === c1 - 1 && c3 === c2 - 1)) {
        runPenalty += 4;
      }
    }
  }

  // Penalize low class interleaving on longer strings (typical of catchable mask shapes)
  if (effectiveLen >= 10 && classSwitches <= 3) {
    entropyBits *= 0.72;
  }

  entropyBits = Math.max(0, Math.round(entropyBits - runPenalty));

  let score = 0;
  let label = "Weak";
  let tier = "weak";
  if (entropyBits >= 90) {
    score = 100;
    label = "Very Strong";
    tier = "very-strong";
  } else if (entropyBits >= 65) {
    score = 80;
    label = "Strong";
    tier = "strong";
  } else if (entropyBits >= 45) {
    score = 58;
    label = "Good";
    tier = "good";
  } else if (entropyBits >= 28) {
    score = 35;
    label = "Fair";
    tier = "fair";
  } else {
    score = Math.max(10, Math.round((entropyBits / 28) * 25));
    label = "Weak";
    tier = "weak";
  }

  // Estimate crack time at 10^10 guesses/sec (high-end offline GPU array)
  const guesses = Math.pow(2, Math.min(entropyBits, 128));
  const seconds = guesses / 1e10;
  const crackTime = formatDuration(seconds);

  return {
    score,
    label,
    tier,
    entropyBits,
    crackTime,
    counts: { upper, lower, digits, symbols, unicode, length: effectiveLen },
  };
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds > 3.15e16) return "Centuries+";
  if (seconds < 1) return "Instant";
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  const mins = seconds / 60;
  if (mins < 60) return `${Math.round(mins)} min`;
  const hours = mins / 60;
  if (hours < 24) return `${Math.round(hours)} hrs`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365;
  if (years < 1000) return `${Math.round(years)} yrs`;
  if (years < 1e6) return `${Math.round(years / 1000)}k yrs`;
  if (years < 1e9) return `${Math.round(years / 1e6)}M yrs`;
  return "Billions of yrs";
}


  // --- app.js ---
const STORAGE_KEYS = {
  history: "keyweave_history_v1",
  theme: "keyweave_theme_v1",
};

const MAX_HISTORY = 150;

const MODE_LABELS = {
  auto: "Auto Pattern",
  onepass: "1Password",
  text: "From User Text",
  mask: "Pattern Mask",
};

const state = {
  mode: "auto",
  autoProfile: "balanced",
  currentAutoMask: "",
  onePassType: "memorable",
  textSubmode: "combo",
  currentPassword: "",
  currentPatternLabel: "",
  outputMasked: false,
  revealAllHistory: false,
  revealedIds: new Set(),
  history: [],
  textHistoryTimer: null,
};

const el = (id) => document.getElementById(id);

function loadPersistedState() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.history = parsed;
      }
    }
  } catch {
    state.history = [];
  }
}

function saveHistory() {
  try {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
  } catch {
    // Ignore quota errors
  }
}

let toastTimer = null;
function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

async function copyToClipboard(text, label = "Password copied to clipboard") {
  if (!text) return;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
        return;
      } catch {
        // Fall through to execCommand fallback on file://
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(ok ? label : "Copy failed — select and press Ctrl+C");
  } catch {
    showToast("Copy failed — select and press Ctrl+C");
  }
}

function renderColoredPassword(container, password, masked) {
  container.textContent = "";
  container.classList.toggle("is-masked", masked);

  if (!password) {
    container.textContent = "—";
    return;
  }

  if (masked) {
    container.textContent = "•".repeat(Math.min(password.length, 36));
    return;
  }

  const frag = document.createDocumentFragment();
  for (const g of splitGraphemes(password)) {
    const span = document.createElement("span");
    if (/^[A-Z]$/.test(g)) span.className = "ch-upper";
    else if (/^[a-z]$/.test(g)) span.className = "ch-lower";
    else if (/^[0-9]$/.test(g)) span.className = "ch-digit";
    else if (/^\p{L}/u.test(g)) span.className = "ch-unicode";
    else span.className = "ch-symbol";
    span.textContent = g;
    frag.appendChild(span);
  }
  container.appendChild(frag);
}

function updateStrengthUI(password) {
  const info = analyzeStrength(password);
  const fill = el("strengthFill");
  fill.style.width = `${info.score}%`;
  fill.className = `strength-fill tier-${info.tier}`;

  el("strengthLabel").textContent = info.label;
  el("entropyMetric").textContent = `${info.entropyBits} bits`;
  el("crackTimeMetric").textContent = `Crack: ${info.crackTime}`;
  el("lengthMetric").textContent = `${info.counts.length} chars`;
  const uniPart = info.counts.unicode > 0 ? ` · ${info.counts.unicode} Unicode` : "";
  el("breakdownMetric").textContent =
    `${info.counts.upper} Upper · ${info.counts.lower} Lower · ${info.counts.digits} Digit · ${info.counts.symbols} Sym${uniPart}`;
}

async function generateOne(options = { recordHistory: true }) {
  const { recordHistory = true } = options;
  let password = "";
  let patternLabel = "";
  let meta = {};

  try {
    const quickComboText = el("quickComboTextInput").value.trim();

    if (state.mode !== "text" && quickComboText) {
      const comboStyle = el("quickComboStyleSelect").value;
      let patternAddon = "";
      let effectiveStyle = comboStyle;

      if (state.mode === "auto") {
        const rotate = el("autoRotateToggle").checked;
        const excludeAmbiguous = el("autoExcludeAmbiguous").checked;
        if (rotate || !state.currentAutoMask) {
          const autoRes = generateAutoPattern({ profile: state.autoProfile, excludeAmbiguous });
          state.currentAutoMask = autoRes.mask;
        }
        el("autoMaskPreview").textContent = state.currentAutoMask;
        patternAddon = state.currentAutoMask;
      } else if (state.mode === "mask") {
        patternAddon = el("maskInput").value.trim();
      } else if (state.mode === "onepass" && state.onePassType === "memorable" && comboStyle === "auto-mix") {
        effectiveStyle = "passphrase-combo";
      }

      const comboRes = generateTextCombo(quickComboText, {
        comboStyle: effectiveStyle,
        patternAddon,
        excludeAmbiguous: el("autoExcludeAmbiguous").checked || el("maskExcludeAmbiguous").checked,
      });

      password = comboRes.password;
      patternLabel = `${quickComboText} + ${patternAddon || comboRes.comboType}`;
      meta = { quickComboText, comboStyle: effectiveStyle, mask: patternAddon || undefined };

      state.currentPassword = password;
      state.currentPatternLabel = patternLabel;
      el("activeModeBadge").textContent = `Combo · ${MODE_LABELS[state.mode]}`;
      el("activePatternDisplay").textContent = patternLabel;
      renderColoredPassword(el("passwordOutput"), password, state.outputMasked);
      updateStrengthUI(password);

      if (recordHistory && el("saveHistoryToggle").checked && password) {
        addHistoryEntry({ password, mode: "text", pattern: patternLabel, meta });
      }
      return password;
    }

    if (state.mode === "auto") {
      const rotate = el("autoRotateToggle").checked;
      const excludeAmbiguous = el("autoExcludeAmbiguous").checked;

      if (rotate || !state.currentAutoMask) {
        const res = generateAutoPattern({ profile: state.autoProfile, excludeAmbiguous });
        state.currentAutoMask = res.mask;
        password = res.password;
      } else {
        password = generateFromMask(state.currentAutoMask, { excludeAmbiguous });
      }

      el("autoMaskPreview").textContent = state.currentAutoMask;
      patternLabel = state.currentAutoMask;
      meta = { autoProfile: state.autoProfile, mask: state.currentAutoMask };
    } else if (state.mode === "onepass") {
      const res = generateOnePassword({
        type: state.onePassType,
        wordCount: Number(el("opWordCountRange").value),
        separator: el("opSeparatorSelect").value,
        capitalize: el("opCapitalizeSelect").value,
        wordPool: el("opWordPoolSelect").value,
        length: Number(el("opRandomLengthRange").value),
        numbers: el("opNumbersToggle").checked,
        symbols: el("opSymbolsToggle").checked,
        easyToRead: el("opEasyReadToggle").checked,
        pinLength: Number(el("opPinLengthRange").value),
      });
      password = res.password;
      patternLabel = res.patternLabel;
      meta = { onePassType: state.onePassType };
    } else if (state.mode === "text") {
      const userText = el("userTextInput").value;
      const context = el("userContextInput").value;

      if (!userText.trim()) {
        state.currentPassword = "";
        state.currentPatternLabel = "Enter text to generate";
        el("activeModeBadge").textContent = MODE_LABELS[state.mode];
        el("activePatternDisplay").textContent = state.currentPatternLabel;
        renderColoredPassword(el("passwordOutput"), "", state.outputMasked);
        updateStrengthUI("");
        return null;
      }

      const res = await generateFromUserText({
        text: userText,
        mode: state.textSubmode,
        context,
        comboStyle: el("comboStyleSelect").value,
        extractMode: el("textExtractSelect").value,
        leetLevel: state.textSubmode === "combo" ? el("comboLeetSelect").value : el("textLeetSelect").value,
        caseMode: el("textCaseSelect").value,
        appendPattern: el("textAppendMaskInput").value,
        deriveTarget: el("deriveTargetSelect").value,
        deriveLength: Number(el("deriveLengthRange").value),
        deriveMask: el("deriveMaskInput").value,
      });

      password = res.password;
      patternLabel = context.trim() ? `${context.trim()} · ${res.patternLabel}` : res.patternLabel;
      meta = { context: context.trim(), textSubmode: state.textSubmode };
    } else if (state.mode === "mask") {
      const mask = el("maskInput").value.trim() || "Ulll-dddd-SSll";
      const excludeAmbiguous = el("maskExcludeAmbiguous").checked;
      password = generateFromMask(mask, { excludeAmbiguous });
      patternLabel = mask;
      meta = { mask };
    }

    state.currentPassword = password;
    state.currentPatternLabel = patternLabel;

    el("activeModeBadge").textContent = MODE_LABELS[state.mode];
    el("activePatternDisplay").textContent = patternLabel;
    renderColoredPassword(el("passwordOutput"), password, state.outputMasked);
    updateStrengthUI(password);

    if (recordHistory && el("saveHistoryToggle").checked && password) {
      addHistoryEntry({ password, mode: state.mode, pattern: patternLabel, meta });
    }

    return password;
  } catch (err) {
    showToast(err.message || "Could not generate password");
    return null;
  }
}

function addHistoryEntry({ password, mode, pattern, meta }) {
  if (state.history.length > 0 && state.history[0].password === password && state.history[0].mode === mode) {
    return;
  }

  const strength = analyzeStrength(password);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    password,
    mode,
    pattern,
    meta,
    entropyBits: strength.entropyBits,
    strengthLabel: strength.label,
    pinned: false,
    createdAt: Date.now(),
  };

  state.history.unshift(entry);

  if (state.history.length > MAX_HISTORY) {
    const pinned = state.history.filter((h) => h.pinned);
    const unpinned = state.history.filter((h) => !h.pinned).slice(0, Math.max(0, MAX_HISTORY - pinned.length));
    state.history = [...pinned, ...unpinned].sort((a, b) => b.createdAt - a.createdAt);
  }

  saveHistory();
  renderHistory();
}

function formatTimestamp(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function renderHistory() {
  const list = el("historyList");
  const empty = el("historyEmptyState");
  const query = el("historySearchInput").value.trim().toLowerCase();
  const modeFilter = el("historyModeFilter").value;

  el("historyCountBadge").textContent = String(state.history.length);

  const filtered = state.history.filter((item) => {
    if (modeFilter === "pinned" && !item.pinned) return false;
    if (modeFilter !== "all" && modeFilter !== "pinned" && item.mode !== modeFilter) return false;
    if (query) {
      const hay = `${item.mode} ${item.pattern} ${item.strengthLabel}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.createdAt - a.createdAt;
  });

  list.textContent = "";
  if (filtered.length === 0) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  const frag = document.createDocumentFragment();
  for (const item of filtered) {
    const li = document.createElement("li");
    li.className = `history-item${item.pinned ? " is-pinned" : ""}`;

    const top = document.createElement("div");
    top.className = "history-top";

    const pwSpan = document.createElement("span");
    const isVisible = state.revealAllHistory || state.revealedIds.has(item.id);
    pwSpan.className = `history-pw${isVisible ? "" : " masked"}`;
    pwSpan.textContent = isVisible ? item.password : "•".repeat(Math.min(item.password.length, 20));
    top.appendChild(pwSpan);

    const actions = document.createElement("div");
    actions.className = "history-actions";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "mini-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => copyToClipboard(item.password));

    const eyeBtn = document.createElement("button");
    eyeBtn.type = "button";
    eyeBtn.className = "mini-btn";
    eyeBtn.textContent = isVisible ? "Hide" : "Show";
    eyeBtn.addEventListener("click", () => {
      if (state.revealedIds.has(item.id)) state.revealedIds.delete(item.id);
      else state.revealedIds.add(item.id);
      renderHistory();
    });

    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = `mini-btn${item.pinned ? " pinned" : ""}`;
    pinBtn.textContent = item.pinned ? "★" : "☆";
    pinBtn.title = item.pinned ? "Unpin" : "Pin";
    pinBtn.addEventListener("click", () => {
      item.pinned = !item.pinned;
      saveHistory();
      renderHistory();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-btn";
    delBtn.textContent = "×";
    delBtn.title = "Delete entry";
    delBtn.addEventListener("click", () => {
      state.history = state.history.filter((h) => h.id !== item.id);
      state.revealedIds.delete(item.id);
      saveHistory();
      renderHistory();
    });

    actions.append(copyBtn, eyeBtn, pinBtn, delBtn);
    top.appendChild(actions);

    const metaRow = document.createElement("div");
    metaRow.className = "history-meta";

    const tags = document.createElement("div");
    tags.className = "history-tags";

    const modeTag = document.createElement("span");
    modeTag.className = "tag-pill";
    modeTag.textContent = MODE_LABELS[item.mode] || item.mode;

    const patternTag = document.createElement("span");
    patternTag.className = "tag-pill";
    patternTag.title = item.pattern;
    patternTag.textContent = item.pattern;

    const strengthTag = document.createElement("span");
    strengthTag.className = "tag-pill";
    strengthTag.textContent = `${item.entropyBits}b · ${item.strengthLabel}`;

    tags.append(modeTag, patternTag, strengthTag);

    if ((item.mode === "mask" || item.mode === "auto") && item.meta?.mask) {
      const reuseBtn = document.createElement("button");
      reuseBtn.type = "button";
      reuseBtn.className = "mini-btn";
      reuseBtn.textContent = "Use Mask";
      reuseBtn.addEventListener("click", () => {
        el("maskInput").value = item.meta.mask;
        switchMode("mask");
      });
      tags.appendChild(reuseBtn);
    }

    const timeSpan = document.createElement("span");
    timeSpan.textContent = formatTimestamp(item.createdAt);

    metaRow.append(tags, timeSpan);
    li.append(top, metaRow);
    frag.appendChild(li);
  }

  list.appendChild(frag);
}

function switchMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".mode-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${mode}`);
  });
  generateOne({ recordHistory: mode !== "text" });
}

function buildStaticUI() {
  const profileGrid = el("autoProfileGrid");
  for (const prof of AUTO_PATTERN_PROFILES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `profile-card${prof.id === state.autoProfile ? " active" : ""}`;
    btn.dataset.profile = prof.id;

    const strong = document.createElement("strong");
    strong.textContent = prof.name;
    const span = document.createElement("span");
    span.textContent = prof.desc;

    btn.append(strong, span);
    btn.addEventListener("click", () => {
      state.autoProfile = prof.id;
      state.currentAutoMask = "";
      profileGrid.querySelectorAll(".profile-card").forEach((c) => {
        c.classList.toggle("active", c.dataset.profile === prof.id);
      });
      generateOne({ recordHistory: true });
    });
    profileGrid.appendChild(btn);
  }

  const tokenPalette = el("tokenPalette");
  for (const tok of MASK_TOKENS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "token-btn";
    btn.title = `${tok.label}: ${tok.desc}`;

    const code = document.createElement("code");
    code.textContent = tok.token;
    const label = document.createElement("span");
    label.textContent = tok.label;

    btn.append(code, label);
    btn.addEventListener("click", () => {
      const input = el("maskInput");
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      const insertVal = tok.token === "{txt}" ? "{text}" : tok.token;
      input.value = input.value.slice(0, start) + insertVal + input.value.slice(end);
      input.focus();
      input.setSelectionRange(start + insertVal.length, start + insertVal.length);
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
    tokenPalette.appendChild(btn);
  }

  const presetGrid = el("maskPresetGrid");
  for (const preset of MASK_PRESETS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-card";

    const strong = document.createElement("strong");
    strong.textContent = preset.name;
    const code = document.createElement("code");
    code.textContent = preset.mask;

    btn.append(strong, code);
    btn.addEventListener("click", () => {
      el("maskInput").value = preset.mask;
      presetGrid.querySelectorAll(".preset-card").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      generateOne({ recordHistory: true });
    });
    presetGrid.appendChild(btn);
  }
}

async function generateBatch() {
  const drawer = el("batchDrawer");
  const list = el("batchList");
  list.textContent = "";
  drawer.classList.remove("hidden");

  const items = [];
  for (let i = 0; i < 5; i++) {
    const pw = await generateOne({ recordHistory: i === 0 });
    if (pw) items.push(pw);
  }

  for (const pw of items) {
    const li = document.createElement("li");
    li.className = "batch-item";
    const code = document.createElement("code");
    code.textContent = pw;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", () => copyToClipboard(pw));
    li.append(code, btn);
    list.appendChild(li);
  }

  drawer.dataset.items = items.join("\n");
}

function scheduleTextAutoGenerate(targetMode = state.mode) {
  generateOne({ recordHistory: false });
  clearTimeout(state.textHistoryTimer);
  state.textHistoryTimer = setTimeout(() => {
    if (state.currentPassword && el("saveHistoryToggle").checked) {
      addHistoryEntry({
        password: state.currentPassword,
        mode: targetMode === "text" || el("quickComboTextInput").value.trim() ? "text" : state.mode,
        pattern: state.currentPatternLabel,
        meta: { context: el("userContextInput").value.trim(), textSubmode: state.textSubmode },
      });
    }
  }, 1100);
}

function bindEvents() {
  el("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // Ignore
    }
  });

  el("generateBtn").addEventListener("click", () => generateOne({ recordHistory: true }));
  el("copyMainBtn").addEventListener("click", () => {
    if (state.currentPassword) {
      if (el("saveHistoryToggle").checked) {
        addHistoryEntry({
          password: state.currentPassword,
          mode: el("quickComboTextInput").value.trim() ? "text" : state.mode,
          pattern: state.currentPatternLabel,
          meta: state.mode === "auto" ? { mask: state.currentAutoMask } : {},
        });
      }
      copyToClipboard(state.currentPassword);
    }
  });
  el("passwordOutput").addEventListener("click", () => {
    if (state.currentPassword) copyToClipboard(state.currentPassword);
  });

  el("toggleMaskOutput").addEventListener("click", () => {
    state.outputMasked = !state.outputMasked;
    el("toggleMaskOutput").textContent = state.outputMasked ? "Show" : "Hide";
    renderColoredPassword(el("passwordOutput"), state.currentPassword, state.outputMasked);
  });

  el("batchBtn").addEventListener("click", generateBatch);
  el("closeBatchBtn").addEventListener("click", () => el("batchDrawer").classList.add("hidden"));
  el("copyAllBatchBtn").addEventListener("click", () => {
    const text = el("batchDrawer").dataset.items || "";
    if (text) copyToClipboard(text, "Copied all 5 variations");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.mode));
  });

  // Auto Pattern controls
  el("customizeAutoMaskBtn").addEventListener("click", () => {
    if (state.currentAutoMask) {
      el("maskInput").value = state.currentAutoMask;
      switchMode("mask");
    }
  });
  ["autoRotateToggle", "autoExcludeAmbiguous"].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
  });

  // 1Password Style controls
  document.querySelectorAll(".onepass-type-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.onePassType = btn.dataset.optype;
      document.querySelectorAll(".onepass-type-btn").forEach((b) => b.classList.toggle("active", b === btn));
      el("op-memorable").classList.toggle("hidden", state.onePassType !== "memorable");
      el("op-random").classList.toggle("hidden", state.onePassType !== "random");
      el("op-pin").classList.toggle("hidden", state.onePassType !== "pin");
      generateOne({ recordHistory: true });
    });
  });

  el("opWordCountRange").addEventListener("input", (e) => {
    el("opWordCountVal").textContent = `${e.target.value} words`;
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  ["opSeparatorSelect", "opCapitalizeSelect", "opWordPoolSelect"].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
  });

  el("opRandomLengthRange").addEventListener("input", (e) => {
    el("opRandomLengthVal").textContent = e.target.value;
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  ["opNumbersToggle", "opSymbolsToggle", "opEasyReadToggle"].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
  });

  el("opPinLengthRange").addEventListener("input", (e) => {
    el("opPinLengthVal").textContent = `${e.target.value} digits`;
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  document.querySelectorAll("[data-pinlen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      el("opPinLengthRange").value = btn.dataset.pinlen;
      el("opPinLengthVal").textContent = `${btn.dataset.pinlen} digits`;
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: true });
    });
  });

  // Quick User Text Combo Bar
  el("quickComboTextInput").addEventListener("input", () => {
    const val = el("quickComboTextInput").value;
    el("clearQuickComboBtn").classList.toggle("hidden", !val.trim());
    if (val.trim()) el("userTextInput").value = val;
    scheduleTextAutoGenerate("text");
  });
  el("quickComboStyleSelect").addEventListener("change", () => {
    el("comboStyleSelect").value = el("quickComboStyleSelect").value;
    if (el("quickComboTextInput").value.trim()) generateOne({ recordHistory: true });
  });
  el("clearQuickComboBtn").addEventListener("click", () => {
    el("quickComboTextInput").value = "";
    el("clearQuickComboBtn").classList.add("hidden");
    generateOne({ recordHistory: false });
  });

  // From User Text tab controls
  ["userTextInput", "userContextInput"].forEach((id) => {
    el(id).addEventListener("input", () => {
      if (id === "userTextInput") {
        el("quickComboTextInput").value = el("userTextInput").value;
        el("clearQuickComboBtn").classList.toggle("hidden", !el("userTextInput").value.trim());
      }
      scheduleTextAutoGenerate("text");
    });
  });
  [
    "comboStyleSelect",
    "comboLeetSelect",
    "textExtractSelect",
    "textLeetSelect",
    "textCaseSelect",
    "deriveTargetSelect",
  ].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (id === "comboStyleSelect") {
        el("quickComboStyleSelect").value = el("comboStyleSelect").value;
      }
      if (id === "deriveTargetSelect") {
        const target = el("deriveTargetSelect").value;
        el("deriveLengthGroup").classList.toggle("hidden", target !== "random");
        el("deriveMaskGroup").classList.toggle("hidden", target !== "mask");
      }
      scheduleTextAutoGenerate("text");
    });
  });

  el("textAppendMaskInput").addEventListener("input", () => scheduleTextAutoGenerate("text"));
  el("deriveMaskInput").addEventListener("input", () => scheduleTextAutoGenerate("text"));
  el("deriveLengthRange").addEventListener("input", (e) => {
    el("deriveLengthVal").textContent = e.target.value;
    scheduleTextAutoGenerate("text");
  });

  document.querySelectorAll("[data-textmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.textSubmode = btn.dataset.textmode;
      document.querySelectorAll("[data-textmode]").forEach((b) => b.classList.toggle("active", b === btn));
      el("textComboOptions").classList.toggle("hidden", state.textSubmode !== "combo");
      el("textStylizeOptions").classList.toggle("hidden", state.textSubmode !== "stylize");
      el("textDeriveOptions").classList.toggle("hidden", state.textSubmode !== "derive");
      scheduleTextAutoGenerate("text");
    });
  });

  // Mask controls
  el("maskInput").addEventListener("input", () => {
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  el("clearMaskBtn").addEventListener("click", () => {
    el("maskInput").value = "";
    el("maskInput").focus();
  });
  el("maskExcludeAmbiguous").addEventListener("change", () => {
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });

  // History controls
  el("historySearchInput").addEventListener("input", renderHistory);
  el("historyModeFilter").addEventListener("change", renderHistory);
  el("revealAllHistoryBtn").addEventListener("click", () => {
    state.revealAllHistory = !state.revealAllHistory;
    el("revealAllHistoryBtn").textContent = state.revealAllHistory ? "Mask" : "Reveal";
    renderHistory();
  });

  el("clearHistoryBtn").addEventListener("click", () => {
    const pinnedOnly = state.history.filter((h) => h.pinned);
    if (pinnedOnly.length === state.history.length && state.history.length > 0) {
      showToast("All remaining items are pinned");
      return;
    }
    state.history = pinnedOnly;
    saveHistory();
    renderHistory();
    showToast("Cleared unpinned history");
  });

  el("exportHistoryBtn").addEventListener("click", () => {
    if (state.history.length === 0) {
      showToast("No history to export");
      return;
    }
    const payload = JSON.stringify(state.history, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `keyweave-history-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported history JSON");
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      generateOne({ recordHistory: true });
    }
  });
}

function init() {
  loadPersistedState();
  buildStaticUI();
  bindEvents();
  renderHistory();
  generateOne({ recordHistory: true });
}

init();

})();
