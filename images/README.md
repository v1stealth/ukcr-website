# UKCR image upload guide

Upload each image to the exact path shown below. The filename is the label for the part of the website it belongs to. Keep the spelling, hyphens and file extension exactly the same as listed.

You can upload JPG, PNG or WebP files. If you use a different extension, update the matching path in `config.js`.

## Brand
- `images/brand/ukcr-logo.webp` — site logo used in the header, footer and partnership heading.

## Home page
- `images/home/home-hero.webp` — large home-page background.
- `images/home/gallery-01-staff-on-duty.webp` — first home gallery image: staff on duty.
- `images/home/gallery-02-life-in-croydon.webp` — second home gallery image: community / city.
- `images/home/gallery-03-roleplay-scenes.webp` — third home gallery image: roleplay scenes.
- `images/home/gallery-04-civilian-life.webp` — fourth home gallery image: civilian roleplay.
- `images/home/announcement-banner.webp` — home-page announcement / partnership banner.

## Department cards
- `images/departments/met-metropolitan-police.webp` — MET card and department header.
- `images/departments/lfb-london-fire-brigade.jpg` — LFB card and department header.
- `images/departments/nh-national-highways.webp` — NH card and department header.
- `images/departments/civ-civilian-businesses.webp` — CIV card and department header.
- `images/departments/modp-ministry-of-defence-police.webp` — MODP card and department header.
- `images/departments/las-london-ambulance-service.webp` — LAS card and department header.
- `images/departments/dvsa-driver-vehicle-standards-agency.webp` — DVSA card and department header.
- `images/departments/mrt-mountain-rescue-team.webp` — MRT card and department header.
- `images/departments/tfl-transport-for-london.webp` — TFL card and department header.

### Optional custom department icons
The small symbols above department names can be replaced with your own uploaded image files. The paths are already listed in `config.js` under `departmentIcons`. Upload square PNG, JPG or WebP images to these exact paths:

- `images/departments/icons/met-icon.webp` — Metropolitan Police (MET).
- `images/departments/icons/lfb-icon.webp` — London Fire Brigade (LFB).
- `images/departments/icons/nh-icon.webp` — National Highways (NH).
- `images/departments/icons/civ-icon.webp` — Civilian Businesses (CIV).
- `images/departments/icons/modp-icon.webp` — Ministry of Defence Police (MODP).
- `images/departments/icons/las-icon.webp` — London Ambulance Service (LAS).
- `images/departments/icons/dvsa-icon.webp` — Driver & Vehicle Standards Agency (DVSA).
- `images/departments/icons/mrt-icon.webp` — Mountain Rescue Team (MRT).
- `images/departments/icons/tfl-icon.webp` — Transport for London (TFL).

Use a transparent background where appropriate. If an icon file is missing or fails to load, the website automatically shows its built-in symbol instead. To use the built-in symbol intentionally, set that department's value to an empty string in `config.js`.

## About and team
- `images/about/about-hero.jpg` — About page background.
- `images/team/staff-01-ace-chairman.jpg` — first staff profile photo (only used when a staff profile is added to `config.js`).

## Partners
- `images/partners/melonly-feature-image.jpg` — Melonly partnership page background.
- `images/partners/melonly-logo.webp` — Melonly logo.

## Legal pages
- `images/legal/legal-page-hero.jpg` — background for the Terms and Privacy pages.

## Uploading on GitHub
1. Open the repository and choose **Add file → Upload files**.
2. Upload the image files using the exact folder and filename above. Create the folders if needed.
3. Commit the upload to the `main` branch.
4. The website will use the images automatically because the paths are already set in `config.js`.

The image files themselves are not included in this repository yet. Until you upload them, the corresponding image areas may show their dark fallback background.

## Changing or adding images later
The authoritative image paths are in `config.js`. Search for the relevant setting (for example `hero`, `gallery`, `departments`, `aboutImage`, `team`, or `partner`) and change only its path if you rename an image.
