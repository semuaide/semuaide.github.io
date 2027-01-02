/**
 * Peta buku tiap game ke rak buku gabungan portal.
 * Setiap game punya daftar buku dan format simpanan sendiri, jadi id buku di dalam game
 * dicocokkan ke entri rak berdasarkan judul dan penulis (bukan berdasarkan angka id).
 * Dibuat dari daftar buku masing-masing game; kunci = id buku di dalam game.
 */
export const GAME_BOOK_MAP: Record<string, Record<string, number>> = {
  "neo-tokyo-survivor": {"1": 59, "2": 60, "3": 61, "4": 62, "5": 63, "6": 64, "7": 65, "8": 66, "9": 67, "10": 68, "11": 69, "12": 70, "13": 71, "14": 72, "15": 73, "16": 74, "17": 75, "18": 76, "19": 77, "20": 78, "21": 16, "22": 36, "23": 9, "24": 14, "25": 13, "26": 24},
  "kaze-pedang-angin": {"1": 55, "2": 79, "3": 80, "4": 81, "5": 82, "6": 83, "7": 84, "8": 85, "9": 86, "10": 87, "11": 88, "12": 89, "13": 90, "14": 91, "15": 92, "16": 93, "17": 94, "18": 95, "19": 23, "20": 18, "21": 11, "22": 10, "23": 6, "24": 15, "25": 13},
  "elemora": {"1": 37, "2": 38, "3": 39, "4": 40, "5": 41, "6": 18, "7": 42, "8": 43, "9": 44, "10": 45, "11": 46, "12": 47, "13": 48, "14": 17, "15": 49, "16": 50, "17": 51, "18": 52, "19": 53, "20": 54},
  "bombgo": {"1": 1, "2": 4, "3": 5, "4": 11, "5": 55, "6": 56, "7": 6, "8": 2, "9": 9, "10": 24, "11": 12, "12": 14, "13": 26, "14": 3, "15": 7, "16": 15, "17": 57, "18": 58, "19": 36, "20": 34},
  "sora-drift": {"1": 110, "2": 111, "3": 112, "4": 113, "5": 114, "6": 115, "7": 116, "8": 38, "9": 117, "10": 118, "11": 119, "12": 120, "13": 121, "14": 122, "15": 123, "16": 124, "17": 125, "18": 17, "19": 2, "20": 29, "21": 35, "22": 10, "23": 18, "24": 36, "25": 11},
  "galaksi-helix-3d": {"1": 126, "2": 127, "3": 128, "4": 129, "5": 130, "6": 131, "7": 132, "8": 133, "9": 134, "10": 135, "11": 136, "12": 137, "13": 138, "14": 75, "15": 110, "16": 78, "17": 76, "18": 111, "19": 3, "20": 22, "21": 25, "22": 4, "23": 35, "24": 29, "25": 9, "26": 2},
  "arkade-awan": {"1": 139, "2": 140, "3": 141, "4": 142, "5": 143, "6": 144, "7": 145, "8": 146, "9": 147, "10": 148, "11": 149, "12": 150, "13": 151, "14": 152, "15": 153, "16": 154, "17": 155, "18": 156, "19": 157, "20": 158, "21": 121, "22": 124, "23": 17, "24": 21, "25": 7, "26": 8, "27": 28, "28": 30, "29": 31, "30": 12},
  "ronin-neon": {"1": 159, "2": 14, "3": 160, "4": 161, "5": 162, "6": 163, "7": 164, "8": 165, "9": 32, "10": 166, "11": 34, "12": 167, "13": 168, "14": 169, "15": 170, "16": 171, "17": 172, "18": 173, "19": 62, "20": 174},
  "kapal-samudra": {"1": 175, "2": 176, "3": 177, "4": 57, "5": 178, "6": 87, "7": 179, "8": 180, "9": 181, "10": 182, "11": 183, "12": 184, "13": 185, "14": 186, "15": 187, "16": 188, "17": 189, "18": 190, "19": 191, "20": 37},
  "lonceng-batu": {"1": 84, "2": 80, "3": 81, "4": 82, "5": 85, "6": 83, "7": 92, "8": 91, "9": 95, "10": 94, "11": 136, "12": 135, "13": 137, "14": 93, "15": 138, "16": 86, "17": 192, "18": 193},
  "pemburu-bayangan": {"dracula": 140, "frankenstein": 71, "and-then-there-were-none": 151, "orient-express": 152, "baskervilles": 153, "the-shining": 139, "rebecca": 122, "shadow-of-the-wind": 194, "name-of-the-rose": 154, "gone-girl": 73, "dorian-gray": 123, "jekyll-hyde": 148, "hill-house": 144, "silence-of-the-lambs": 72, "dragon-tattoo": 65, "wuthering-heights": 195, "mexican-gothic": 149, "the-historian": 196, "thirteenth-tale": 197, "silent-patient": 63},
  "koridor-404": {"1": 63, "2": 151, "3": 152, "4": 73, "5": 64, "6": 72, "7": 65, "8": 122, "9": 74, "10": 155, "11": 156, "12": 157, "13": 153, "14": 67, "15": 68, "16": 66, "17": 158, "18": 154},
  "petualangan-angka": {"1": 112, "2": 126, "3": 127, "4": 128, "5": 129, "6": 130, "7": 78, "8": 75, "9": 76, "10": 59, "11": 131, "12": 198, "13": 132, "14": 133, "15": 134, "16": 39, "17": 124, "18": 125},
  "stasiun-terakhir": {"1": 199, "2": 200, "3": 201, "4": 202, "5": 203, "6": 204, "7": 205, "8": 206, "9": 207, "10": 208, "11": 209, "12": 210, "13": 211, "14": 197, "15": 194, "16": 196, "17": 212, "18": 213},
  "duel": {"art-of-war": 55, "book-of-five-rings": 214, "48-laws-of-power": 24, "meditations": 23, "mans-search-for-meaning": 15, "sapiens": 2, "extreme-ownership": 215, "cant-hurt-me": 13, "bumi-manusia": 216, "laskar-pelangi": 217, "tao-of-jeet-kune-do": 218, "bushido": 219, "hagakure": 220, "the-prince": 79, "on-war": 221, "33-strategies-of-war": 222, "guns-germs-and-steel": 87, "sejarah-nusantara": 223, "leaders-eat-last": 224, "atomic-habits": 1},
  "kaset-99": {"1": 204, "2": 16, "3": 60, "4": 61, "5": 225, "6": 211, "7": 226, "8": 227, "9": 228, "10": 229, "11": 230, "12": 231, "13": 232, "14": 233, "15": 234, "16": 235, "17": 236, "18": 237},
  "lantai-b3": {"01": 273, "02": 72, "03": 274, "04": 142, "05": 139, "06": 202, "07": 141, "08": 201, "09": 275, "10": 276, "11": 277, "12": 278, "13": 279, "14": 280, "15": 213, "16": 281, "17": 282, "18": 283},
  "loper-koran": {"wonder": 284, "matilda": 124, "laskar-pelangi": 217, "the-kite-runner": 285, "the-boy-who-harnessed-the-wind": 286, "atomic-habits": 1, "rich-dad-poor-dad": 5, "i-am-malala": 287, "bumi-manusia": 216, "ready-player-one": 288, "charlottes-web": 39, "the-hunger-games": 289},
  "pasukan-mini": {"57": 57, "40": 40, "41": 41, "43": 43, "50": 50, "52": 52, "48": 48, "44": 44, "46": 46, "53": 53, "54": 54, "58": 58, "229": 229, "230": 230, "286": 286, "18": 18, "42": 42, "49": 49, "47": 47, "45": 45, "124": 124, "125": 125, "38": 38, "37": 37, "17": 17},
  "gasing-tempur": {"the-art-of-war": 55, "the-book-of-five-rings": 214, "grit": 83, "project-hail-mary": 229, "nusantara": 223, "the-jungle-book": 40, "eragon": 53, "endurance": 175, "treasure-island": 57, "tao-of-jeet-kune-do": 218},
  "kursi-panas": {"bumi-manusia": 216, "laskar-pelangi": 217, "sapiens": 2, "atomic-habits": 1, "factfulness": 29, "the-alchemist": 11, "thinking-fast-slow": 3, "educated": 10, "nusantara-vlekke": 223, "cosmos": 110},
};

/** Jumlah buku di daftar masing-masing game. */
export const GAME_BOOK_TOTALS: Record<string, number> = {
  "neo-tokyo-survivor": 26,
  "kaze-pedang-angin": 25,
  "elemora": 20,
  "bombgo": 20,
  "sora-drift": 25,
  "galaksi-helix-3d": 26,
  "arkade-awan": 30,
  "ronin-neon": 20,
  "kapal-samudra": 20,
  "lonceng-batu": 18,
  "pemburu-bayangan": 20,
  "koridor-404": 18,
  "petualangan-angka": 18,
  "stasiun-terakhir": 18,
  "duel": 20,
  "kaset-99": 18,
  "lantai-b3": 18,
  "loper-koran": 12,
  "pasukan-mini": 25,
  "gasing-tempur": 10,
  "kursi-panas": 10,
};
