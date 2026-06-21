# IMAGE-NOTES — مكتب الأزوري للعقار (alazwari)

Real-estate office. Real Google-Maps photos, professional re-output only (Pillow). No AI generation.

## Output set (`assets/img/`)
- **hero.jpg** (1600×900, 16:9) — HERO. Night shot of the branded illuminated storefront: "الأزوري للعقار" wordmark + blue "AZ" roundel logo, lit office behind glass. Strongest brand image. From r-1.
- **g1.jpg** (1200×900, 4:3) — Daytime storefront with the الأزوري sign + AZ glass-etched logo on the door. From r-2.
- **g2.jpg** (1200×900, 4:3) — Office interior through glass: reception seating, striped feature wall, ceiling cove lighting. From r-4.
- **g3.jpg** (960×1200, 4:5 portrait) — Building exterior; the الأزوري corner unit visible on the ground floor. Tall-format. From r-5.
- **logo.jpg** (1600×900) — Tight crop of the الأزوري wordmark + full AZ roundel from the lit sign, for use as a wordmark. From r-1.

## Kept (4 of 9) + 1 logo crop
- r-1 → hero + logo (their own branded sign + AZ logo, night)
- r-2 → g1 (their own branded sign + AZ logo, day)
- r-4 → g2 (their own office interior; matches the storefront fit-out)
- r-5 → g3 (building exterior showing their corner unit)

## Excluded
- r-3 — Building render with a phone-number TEXT OVERLAY (انصل الان / 0591616762); upscaled/low-quality, looks like an ad. Excluded.
- r-6 — Apartments-for-sale facade carrying a DIFFERENT company's "شقق للبيع" sign (الرؤية الذكي).
- r-7 — Meeting room branded "EAB HOME ESTATE" — DIFFERENT business.
- r-8 — Storefront "النسور للعقارات" — DIFFERENT business (and shows identifiable people).
- r-9 — Building exterior "رموز التوسط للعقار / بصمة بناء" — DIFFERENT business.

## Processing
Smart-crop via `ImageOps.fit` (LANCZOS) to fixed ratios with subject-centered focus. Clean corporate grade: `autocontrast(cutoff=0.4)`, brightness 1.03, contrast 1.05, saturation 1.06 (subtle/cool), Sharpness 1.15 + `UnsharpMask(1.3,60,2)`. Progressive JPEG q88, long edge ≤1600. Consistent look across the set. Raw retained in `img_raw/`.
