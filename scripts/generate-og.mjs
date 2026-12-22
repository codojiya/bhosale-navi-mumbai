import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const OUT_BRAND = path.join(PUBLIC, "images", "brand");
const OUT_OG = path.join(PUBLIC, "images", "og");
const SRC_IMAGES = path.join(ROOT, "source-assets", "images");
const SRC_LOGO_SVG = path.join(
  ROOT,
  "source-assets",
  "logo",
  "Bhosale-Patekar-Group_Logo.svg"
);

fs.mkdirSync(OUT_BRAND, { recursive: true });
fs.mkdirSync(OUT_OG, { recursive: true });

// Extract raw inner markup from verified client SVG logo and style crisp inverse white + signature crimson diamond
const rawLogo = fs.readFileSync(SRC_LOGO_SVG, "utf8");
const logoInner = rawLogo
  .replace(/<svg[^>]*>/i, "")
  .replace(/<\/svg>/i, "")
  .replace(/<title>.*?<\/title>/i, "")
  .replace(/fill="#822883"/g, 'fill="#F6F4F0"')
  .replace(/fill="#ED1C24"/g, 'fill="#F6F4F0"')
  .replace(/fill="#E51E30"/g, 'fill="#E51E30"');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// ------------------------------------------------------------
// 1. MASTER BRAND OG IMAGE (1200 x 630 JPEG)
// ------------------------------------------------------------
async function generateBrandOg() {
  const cityopia = await sharp(
    path.join(SRC_IMAGES, "ebf6acd890e3_cityopia-alta-vida.jpg")
  )
    .resize(344, 534, { fit: "cover", position: "center" })
    .toBuffer();

  const mangalmurti = await sharp(
    path.join(SRC_IMAGES, "5a5ac1f9901e_shree-mangalmurti.jpg")
  )
    .resize(212, 259, { fit: "cover", position: "center" })
    .toBuffer();

  const chaityanya = await sharp(
    path.join(SRC_IMAGES, "10525da799a8_sai-chaityanya.jpg")
  )
    .resize(212, 259, { fit: "cover", position: "center" })
    .toBuffer();

  const overlaySvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#14242e"/>
      <stop offset="55%" stop-color="#182b36"/>
      <stop offset="100%" stop-color="#223f50"/>
    </linearGradient>
    <linearGradient id="brassLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#b89a6a"/>
      <stop offset="100%" stop-color="#b89a6a" stop-opacity="0.15"/>
    </linearGradient>
  </defs>

  <!-- Deep coastal architectural background -->
  <rect width="1200" height="630" fill="url(#bgGrad)"/>

  <!-- Subtle architectural vertical grid hairlines -->
  <line x1="64" y1="0" x2="64" y2="630" stroke="#f6f4f0" stroke-opacity="0.06" stroke-width="1"/>
  <line x1="594" y1="0" x2="594" y2="630" stroke="#f6f4f0" stroke-opacity="0.08" stroke-width="1"/>
  <line x1="0" y1="566" x2="1200" y2="566" stroke="#f6f4f0" stroke-opacity="0.08" stroke-width="1"/>

  <!-- Outer subtle frame on photo collage -->
  <rect x="611" y="47" width="346" height="536" fill="none" stroke="#b89a6a" stroke-opacity="0.45" stroke-width="1"/>
  <rect x="971" y="47" width="214" height="261" fill="none" stroke="#b89a6a" stroke-opacity="0.35" stroke-width="1"/>
  <rect x="971" y="322" width="214" height="261" fill="none" stroke="#b89a6a" stroke-opacity="0.35" stroke-width="1"/>

  <!-- Brand SVG Logo -->
  <g transform="translate(64, 54) scale(0.68)">
    ${logoInner}
  </g>

  <!-- Eyebrow -->
  <line x1="64" y1="186" x2="108" y2="186" stroke="#b89a6a" stroke-width="2"/>
  <text x="122" y="191" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" letter-spacing="3" fill="#c7d1d4">NAVI MUMBAI  &#183;  EST. 2003</text>

  <!-- Editorial Headline -->
  <text x="64" y="272" font-family="Georgia, Times New Roman, serif" font-size="56" font-weight="400" fill="#f6f4f0">Innovating Today,</text>
  <text x="64" y="338" font-family="Georgia, Times New Roman, serif" font-size="56" font-style="italic" font-weight="400" fill="#e5d7be">Inspiring Tomorrow.</text>

  <!-- Divider rule -->
  <line x1="64" y1="382" x2="536" y2="382" stroke="url(#brassLine)" stroke-width="1.2"/>

  <!-- Verified Metrics -->
  <g transform="translate(64, 424)">
    <text x="0" y="0" font-family="Georgia, Times New Roman, serif" font-size="28" fill="#f6f4f0">9,27,500</text>
    <text x="0" y="22" font-family="Segoe UI, Arial, sans-serif" font-size="11" letter-spacing="2" fill="#c7d1d4">SQ. FT. DELIVERED</text>

    <line x1="158" y1="-22" x2="158" y2="28" stroke="#f6f4f0" stroke-opacity="0.18" stroke-width="1"/>

    <text x="184" y="0" font-family="Georgia, Times New Roman, serif" font-size="28" fill="#f6f4f0">24,11,900</text>
    <text x="184" y="22" font-family="Segoe UI, Arial, sans-serif" font-size="11" letter-spacing="2" fill="#c7d1d4">ONGOING &amp; UPCOMING</text>

    <line x1="364" y1="-22" x2="364" y2="28" stroke="#f6f4f0" stroke-opacity="0.18" stroke-width="1"/>

    <text x="390" y="0" font-family="Georgia, Times New Roman, serif" font-size="28" fill="#f6f4f0">57</text>
    <text x="390" y="22" font-family="Segoe UI, Arial, sans-serif" font-size="11" letter-spacing="2" fill="#c7d1d4">PROJECTS</text>
  </g>

  <!-- Supporting regional line -->
  <text x="64" y="510" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#c7d1d4" letter-spacing="0.4">Residential, Commercial &amp; Civil Contracting &#183; Maharashtra</text>

  <!-- Bottom domain bar -->
  <text x="64" y="601" font-family="Segoe UI, Arial, sans-serif" font-size="13" letter-spacing="1.6" fill="#b89a6a">bhosale-navi-mumbai.vercel.app</text>
  <text x="564" y="601" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" letter-spacing="2" fill="#9fb0b8">BY MINDLOOMS</text>
</svg>`);

  // Caption ribbon over collage bottom
  const captionSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect x="612" y="544" width="344" height="38" fill="#14242e" fill-opacity="0.82"/>
  <text x="628" y="568" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" letter-spacing="1.8" fill="#f6f4f0">CITYOPIA ALTA VIDA &#183; PANVEL</text>
  <rect x="972" y="276" width="212" height="31" fill="#14242e" fill-opacity="0.82"/>
  <text x="984" y="296" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" letter-spacing="1.4" fill="#f6f4f0">SHREE MANGALMURTI</text>
  <rect x="972" y="551" width="212" height="31" fill="#14242e" fill-opacity="0.82"/>
  <text x="984" y="571" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" letter-spacing="1.4" fill="#f6f4f0">SAI CHAITYANYA &#183; ULWE</text>
</svg>`);

  const outPath = path.join(OUT_BRAND, "og-share.jpg");
  await sharp({
    create: { width: 1200, height: 630, channels: 4, background: "#182b36" },
  })
    .composite([
      { input: overlaySvg, top: 0, left: 0 },
      { input: cityopia, top: 48, left: 612 },
      { input: mangalmurti, top: 48, left: 972 },
      { input: chaityanya, top: 323, left: 972 },
      { input: captionSvg, top: 0, left: 0 },
    ])
    .jpeg({ quality: 84, progressive: true, mozjpeg: true })
    .toFile(outPath);

  const kb = Math.round(fs.statSync(outPath).size / 1024);
  console.log(`Brand OG generated: ${outPath} (${kb} KB)`);
}

// ------------------------------------------------------------
// 2. INDIVIDUAL PROJECT OG IMAGES (1200 x 630 JPEG for ALL 33)
// ------------------------------------------------------------
const projectMeta = [
  // Ongoing (6)
  { slug: "cityopia-alta-vida", name: "Cityopia Alta Vida", location: "Panvel, Navi Mumbai", status: "ongoing", category: "Residential", src: "ebf6acd890e3_cityopia-alta-vida.jpg" },
  { slug: "shree-mangalmurti", name: "Shree Mangalmurti", location: "Kudave, Panvel", status: "ongoing", category: "Residential", src: "5a5ac1f9901e_shree-mangalmurti.jpg" },
  { slug: "sai-chaityanya", name: "Sai Chaityanya", location: "Ulwe, Navi Mumbai", status: "ongoing", category: "Mixed-Use", src: "10525da799a8_sai-chaityanya.jpg" },
  { slug: "sai-prabhat", name: "Sai Prabhat", location: "Chiplun, Ratnagiri", status: "ongoing", category: "Residential", src: "532767c5f679_sai-prabhat.jpg" },
  { slug: "sai-mandir", name: "Sai Mandir", location: "Guhaghar, Ratnagiri", status: "ongoing", category: "Residential", src: "46f5e56ce0af_sai-mandir.jpg" },
  { slug: "bhosale-bluebell", name: "Bhosale Bluebell", location: "Ulwe, Navi Mumbai", status: "ongoing", category: "Residential", src: "978ed0d34b8f_bhosale-bluebell.jpg" },
  // Upcoming (1)
  { slug: "upper-kharghar-dharnagaon", name: "Upper Kharghar (Dharnagaon)", location: "Kharghar, Navi Mumbai", status: "upcoming", category: "Residential", src: "d7b81a46b2ff_dharnagaon.jpg" },
  // Completed (26)
  { slug: "bhakti-heights", name: "Bhakti Heights", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "eb0f55f22927_bhakti-heights.jpg" },
  { slug: "bhakti-aura", name: "Bhakti Aura", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "70f5c919a6f8_bhakti-aura.jpg" },
  { slug: "vishalgad", name: "Vishalgad", location: "Kamothe, Navi Mumbai", status: "completed", category: "Residential", src: "399c611ead37_vishalgad.jpg" },
  { slug: "pratapgad", name: "Pratapgad", location: "Kamothe, Navi Mumbai", status: "completed", category: "Residential", src: "ee4c95ca028f_pratapgad.jpg" },
  { slug: "tapaswi-aradhana", name: "Tapaswi Aradhana", location: "Kharghar, Navi Mumbai", status: "completed", category: "Residential", src: "bb9cada81439_tapaswi-aradhana.jpg" },
  { slug: "bhosale-tulip", name: "Bhosale Tulip", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "f99aec25dc86_bhosale-tulip.jpg" },
  { slug: "bhosale-orchid", name: "Bhosale Orchid", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "48d4ca9e3e91_bhosale-orchid.jpg" },
  { slug: "mahalaxmi-residency", name: "Mahalaxmi Residency", location: "Chiplun, Ratnagiri", status: "completed", category: "Residential", src: "b3a108d569d2_mahalaxmi-residency.jpg" },
  { slug: "sai-prime", name: "Sai Prime", location: "Chiplun, Ratnagiri", status: "completed", category: "Residential", src: "8c0d2ba88acc_sai-prime.jpg" },
  { slug: "sai-sangam", name: "Sai Sangam", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "b9720ea8cba9_sai-sangam.jpg" },
  { slug: "bhosale-marigold", name: "Bhosale Marigold", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "fe6a58e99713_bhosale-marigold.jpg" },
  { slug: "bhosale-lotus", name: "Bhosale Lotus", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "9ffd0e83f5a1_bhosale-lotus.jpg" },
  { slug: "bhosale-cosmos", name: "Bhosale Cosmos", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "2f9e6dc257a7_bhosale-cosmos.jpg" },
  { slug: "bhosale-palash", name: "Bhosale Palash", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "a51c0d3492da_bhosale-palash.jpg" },
  { slug: "bhosale-jasmine", name: "Bhosale Jasmine", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "56d8525fc665_bhosale-jasmine.jpg" },
  { slug: "bhosale-daffodil", name: "Bhosale Daffodil", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "eb16f34044ca_bhosale-daffodil.jpg" },
  { slug: "bhosale-iris", name: "Bhosale Iris", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "4848e7dfa711_bhosale-iris.jpg" },
  { slug: "bhosale-honesty", name: "Bhosale Honesty", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "95cdfc983392_bhosale-honesty.jpg" },
  { slug: "sai-siddhi", name: "Sai Siddhi", location: "Chiplun, Ratnagiri", status: "completed", category: "Residential", src: "528a630348ba_sai-siddhi.jpg" },
  { slug: "bhosale-bluestar", name: "Bhosale Bluestar", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "bfd0eba8c510_bhosale-bluestar.jpg" },
  { slug: "bhosale-carnation", name: "Bhosale Carnation", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "5eb7ccc2eb21_bhosale-carnation.jpg" },
  { slug: "parvati-apartment", name: "Parvati Apartment", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "96bc5b581b0b_parvati-apartment.jpg" },
  { slug: "savita-villa", name: "Savita Villa", location: "Ulwe, Navi Mumbai", status: "completed", category: "Residential", src: "31367ac83285_savita-villa.jpg" },
  { slug: "sambhuraje-apartment", name: "Sambhuraje Apartment", location: "Jaat, Sangli", status: "completed", category: "Residential", src: "27447b36d7dc_sambhuraje-apartment.jpg" },
  { slug: "shree-ganesh", name: "Shree Ganesh", location: "Sangola, Solapur", status: "completed", category: "Residential", src: "921e812f4de3_shree-ganesh.jpg" },
  { slug: "laxmidevi-school-and-college", name: "Laxmidevi School & College", location: "Sangola, Solapur", status: "completed", category: "Institutional", src: "3b089059015c_laxmidevi-school-and-college.jpg" },
];

async function generateProjectOgs() {
  let maxKb = 0;
  for (const p of projectMeta) {
    const srcPath = path.join(SRC_IMAGES, p.src);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing source image for ${p.slug}: ${srcPath}`);
    }

    // Native portrait aspect 473x550 scaled cleanly to 450x523 inside right matte frame
    const renderBuf = await sharp(srcPath)
      .resize(450, 524, { fit: "cover", position: "center" })
      .toBuffer();

    const statusColor =
      p.status === "ongoing"
        ? "#80502d"
        : p.status === "upcoming"
        ? "#35586c"
        : "#223f50";
    const statusLabel =
      p.status === "ongoing"
        ? "ONGOING DEVELOPMENT"
        : p.status === "upcoming"
        ? "UPCOMING HORIZON"
        : "COMPLETED LANDMARK";

    const lines = wrapLines(p.name, 19);
    const fontSize = lines.length > 1 ? 48 : p.name.length > 16 ? 50 : 58;
    const lineHeight = fontSize * 1.12;
    const titleStartY = lines.length > 1 ? 286 : 316;

    const titleSvg = lines
      .map(
        (line, i) =>
          `<text x="64" y="${Math.round(
            titleStartY + i * lineHeight
          )}" font-family="Georgia, Times New Roman, serif" font-size="${fontSize}" font-weight="400" fill="#f6f4f0">${escapeXml(
            line
          )}</text>`
      )
      .join("\n  ");

    const afterTitleY = Math.round(titleStartY + (lines.length - 1) * lineHeight);

    const svg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#14242e"/>
      <stop offset="60%" stop-color="#182b36"/>
      <stop offset="100%" stop-color="#223f50"/>
    </linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#b89a6a"/>
      <stop offset="100%" stop-color="#b89a6a" stop-opacity="0.1"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#pbg)"/>
  <line x1="64" y1="0" x2="64" y2="630" stroke="#f6f4f0" stroke-opacity="0.06" stroke-width="1"/>
  <line x1="0" y1="566" x2="1200" y2="566" stroke="#f6f4f0" stroke-opacity="0.08" stroke-width="1"/>

  <!-- Subtle architectural double frame around real project render -->
  <rect x="686" y="42" width="474" height="546" fill="#0f1b23"/>
  <rect x="686" y="42" width="474" height="546" fill="none" stroke="#b89a6a" stroke-opacity="0.5" stroke-width="1"/>

  <!-- Client Brand Logo -->
  <g transform="translate(64, 52) scale(0.64)">
    ${logoInner}
  </g>

  <!-- Status Badge -->
  <rect x="64" y="182" width="${Math.max(190, statusLabel.length * 9.5 + 32)}" height="32" fill="${statusColor}"/>
  <text x="80" y="203" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" letter-spacing="2" fill="#f6f4f0">${statusLabel}</text>

  <!-- Project Title -->
  ${titleSvg}

  <!-- Brass Divider -->
  <line x1="64" y1="${afterTitleY + 34}" x2="590" y2="${afterTitleY + 34}" stroke="url(#brass)" stroke-width="1.2"/>

  <!-- Location & Typology -->
  <text x="64" y="${afterTitleY + 72}" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="500" fill="#e5d7be">${escapeXml(
      p.location
    )}</text>
  <text x="64" y="${afterTitleY + 100}" font-family="Segoe UI, Arial, sans-serif" font-size="12" letter-spacing="2.2" fill="#c7d1d4">${escapeXml(
      p.category.toUpperCase()
    )}  &#183;  MAHARASHTRA</text>

  <!-- Bottom Meta Bar -->
  <text x="64" y="601" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" letter-spacing="1.6" fill="#b89a6a">bhosale-navi-mumbai.vercel.app</text>
  <text x="650" y="601" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" letter-spacing="1.8" fill="#9fb0b8">EST. 2003</text>
</svg>`);

    const outPath = path.join(OUT_OG, `${p.slug}.jpg`);
    await sharp({
      create: { width: 1200, height: 630, channels: 4, background: "#182b36" },
    })
      .composite([
        { input: svg, top: 0, left: 0 },
        { input: renderBuf, top: 53, left: 698 },
      ])
      .jpeg({ quality: 84, progressive: true, mozjpeg: true })
      .toFile(outPath);

    const kb = Math.round(fs.statSync(outPath).size / 1024);
    if (kb > maxKb) maxKb = kb;
  }

  console.log(
    `Generated ${projectMeta.length} project OG images in public/images/og/ (max size: ${maxKb} KB)`
  );
}

await generateBrandOg();
await generateProjectOgs();
