# Bhosale Patekar Group

Run `npm ci` and `npm run dev` from this folder. For a production preview, run `npm run build` followed by `npm start`. See `.env.example` for the site URL and optional sales and careers webhooks.

## Images

Keep original client artwork in `source-assets`. The image optimizer reads client images from `source-assets/images`, the SVG from `source-assets/logo` and conceptual studies from `source-assets/editorial`. Only optimized files in `public/images` are served to visitors.

Add new project and award filenames to the source map in `scripts/optimize-assets.mjs`. Run `npm run images` after changing source images. Include the generated WebP variants and `src/lib/image-widths.json` with the site. Use full-size WebP paths and accurate sizes with Next Image.
