import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(process.cwd(), "source-assets");
const SRC_IMAGES = path.join(ROOT, "images");
const SRC_LOGO = path.join(ROOT, "logo");
const PUBLIC = path.join(process.cwd(), "public");
const DIRS = [
  "images/brand",
  "images/projects/ongoing",
  "images/projects/completed",
  "images/projects/upcoming",
  "images/leadership",
  "images/awards",
  "images/csr",
  "images/editorial",
];

for (const d of DIRS) {
  fs.mkdirSync(path.join(PUBLIC, d), { recursive: true });
}

// Cleanly copy original SVG logo and favicon
fs.copyFileSync(
  path.join(SRC_LOGO, "Bhosale-Patekar-Group_Logo.svg"),
  path.join(PUBLIC, "images/brand/logo.svg"),
);
const projectMap = {
  // Ongoing (6)
  "ebf6acd890e3_cityopia-alta-vida.jpg":
    "images/projects/ongoing/cityopia-alta-vida.webp",
  "5a5ac1f9901e_shree-mangalmurti.jpg":
    "images/projects/ongoing/shree-mangalmurti.webp",
  "10525da799a8_sai-chaityanya.jpg":
    "images/projects/ongoing/sai-chaityanya.webp",
  "532767c5f679_sai-prabhat.jpg": "images/projects/ongoing/sai-prabhat.webp",
  "46f5e56ce0af_sai-mandir.jpg": "images/projects/ongoing/sai-mandir.webp",
  "978ed0d34b8f_bhosale-bluebell.jpg":
    "images/projects/ongoing/bhosale-bluebell.webp",

  // Completed (26)
  "eb0f55f22927_bhakti-heights.jpg":
    "images/projects/completed/bhakti-heights.webp",
  "70f5c919a6f8_bhakti-aura.jpg": "images/projects/completed/bhakti-aura.webp",
  "399c611ead37_vishalgad.jpg": "images/projects/completed/vishalgad.webp",
  "ee4c95ca028f_pratapgad.jpg": "images/projects/completed/pratapgad.webp",
  "bb9cada81439_tapaswi-aradhana.jpg":
    "images/projects/completed/tapaswi-aradhana.webp",
  "f99aec25dc86_bhosale-tulip.jpg":
    "images/projects/completed/bhosale-tulip.webp",
  "48d4ca9e3e91_bhosale-orchid.jpg":
    "images/projects/completed/bhosale-orchid.webp",
  "b3a108d569d2_mahalaxmi-residency.jpg":
    "images/projects/completed/mahalaxmi-residency.webp",
  "8c0d2ba88acc_sai-prime.jpg": "images/projects/completed/sai-prime.webp",
  "b9720ea8cba9_sai-sangam.jpg": "images/projects/completed/sai-sangam.webp",
  "fe6a58e99713_bhosale-marigold.jpg":
    "images/projects/completed/bhosale-marigold.webp",
  "9ffd0e83f5a1_bhosale-lotus.jpg":
    "images/projects/completed/bhosale-lotus.webp",
  "2f9e6dc257a7_bhosale-cosmos.jpg":
    "images/projects/completed/bhosale-cosmos.webp",
  "a51c0d3492da_bhosale-palash.jpg":
    "images/projects/completed/bhosale-palash.webp",
  "56d8525fc665_bhosale-jasmine.jpg":
    "images/projects/completed/bhosale-jasmine.webp",
  "eb16f34044ca_bhosale-daffodil.jpg":
    "images/projects/completed/bhosale-daffodil.webp",
  "4848e7dfa711_bhosale-iris.jpg":
    "images/projects/completed/bhosale-iris.webp",
  "95cdfc983392_bhosale-honesty.jpg":
    "images/projects/completed/bhosale-honesty.webp",
  "528a630348ba_sai-siddhi.jpg": "images/projects/completed/sai-siddhi.webp",
  "bfd0eba8c510_bhosale-bluestar.jpg":
    "images/projects/completed/bhosale-bluestar.webp",
  "5eb7ccc2eb21_bhosale-carnation.jpg":
    "images/projects/completed/bhosale-carnation.webp",
  "96bc5b581b0b_parvati-apartment.jpg":
    "images/projects/completed/parvati-apartment.webp",
  "31367ac83285_savita-villa.jpg":
    "images/projects/completed/savita-villa.webp",
  "27447b36d7dc_sambhuraje-apartment.jpg":
    "images/projects/completed/sambhuraje-apartment.webp",
  "921e812f4de3_shree-ganesh.jpg":
    "images/projects/completed/shree-ganesh.webp",
  "3b089059015c_laxmidevi-school-and-college.jpg":
    "images/projects/completed/laxmidevi-school-and-college.webp",

  // Upcoming (1)
  "d7b81a46b2ff_dharnagaon.jpg":
    "images/projects/upcoming/upper-kharghar-dharnagaon.webp",

  // Leadership (2)
  "bae382a7d46f_babasaheb-mahadev-bhosale.jpg":
    "images/leadership/babasaheb-mahadev-bhosale.webp",
  "1d39cfb90db7_prashant-prabhakar-patekar.jpg":
    "images/leadership/prashant-prabhakar-patekar.webp",

  // Awards (4)
  "699558add1e7_01.png": "images/awards/lokmat-certificate-2018.webp",
  "a1893ea670e9_02.png": "images/awards/lokmat-trophy-2018.webp",
  "7e3f8f3d4900_03.png": "images/awards/bcn-award-2022.webp",
  "3351ace56486_04.png": "images/awards/bll-tribute-excellence.webp",

  // CSR (1)
  "d4f2898244cd_csr01.jpg": "images/csr/education-and-hospital.webp",
};

// All sizes are encoded from the original, never from another derivative.
// Add new generated originals to source-assets/editorial before running npm run images.
const editorial = path.join(ROOT, "editorial");
const widths = {};
let count = 0,
  originalBytes = 0,
  fullBytes = 0;
async function encode(input, destination, maximum = 1920) {
  const meta = await sharp(input).metadata();
  const full = Math.min(meta.width, maximum);
  const isAward = destination.includes("/awards/");
  const isIcon = destination.endsWith("favicon.webp");
  const sizes = [
    ...(destination.includes("/projects/")
      ? [96, 192, 320, 384]
      : isAward
        ? [320]
        : [360, 480, 640, 768, 1024, 1280, 1440]
    ).filter((w) => w < full * 0.94),
    full,
  ];
  widths["/" + destination] = sizes;
  originalBytes += fs.statSync(input).size;
  for (const width of sizes) {
    const file = path.join(
      PUBLIC,
      width === full
        ? destination
        : destination.replace("images/", "images/responsive/" + width + "/"),
    );
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const result = await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({
        quality: isAward ? 94 : full <= 640 ? 88 : 85,
        alphaQuality: 100,
        smartSubsample: true,
        effort: 5,
        lossless: isIcon,
      })
      .toFile(file);
    if (
      result.format !== "webp" ||
      result.width !== width ||
      (meta.hasAlpha && !(await sharp(file).metadata()).hasAlpha)
    )
      throw new Error(file);
    if (width === full) fullBytes += result.size;
    count++;
  }
}
for (const [source, dest] of Object.entries(projectMap))
  await encode(path.join(SRC_IMAGES, source), dest);
await encode(
  path.join(SRC_IMAGES, "13629327a99c_fav.png"),
  "images/brand/favicon.webp",
);
for (const file of fs.readdirSync(editorial).sort()) {
  if (!/\.(png|jpe?g|webp|tiff?)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const dest = "images/editorial/" + name + ".webp";
  if (widths["/" + dest]) throw new Error("Duplicate image name: " + name);
  await encode(
    path.join(editorial, file),
    dest,
    name === "alcove" ? 960 : 1920,
  );
}
await sharp(path.join(editorial, "hero-architecture.jpg"))
  .resize(1200, 630)
  .webp({ quality: 88, effort: 5 })
  .toFile(path.join(PUBLIC, "images/brand/og-share.webp"));
fs.writeFileSync(
  "src/lib/image-widths.json",
  JSON.stringify(widths, null, 2) + "\n",
);
console.log({
  masters: Object.keys(widths).length,
  webpFilesIncludingSocial: count + 1,
  originalBytes,
  fullBytes,
});
