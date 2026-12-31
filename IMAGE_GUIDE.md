# Image placement guide

IDs 01–10 are permanent and are used by the six-page prototype. Allocate new slots from 11 onward. Never renumber or reuse an ID, even when retired. Record retirements here and in the registry. No IDs are retired yet.

Photographs are supplied by the project owner. No stock or AI-generated animal photography. The official logo is separate from this registry.

| ID | Page / section | Subject | Ratio | Suggested dimensions | Composition | Priority |
|---|---|---|---|---|---|---|
| 01 | Home / Hero | Dogs at Vimaan Suan Foundation | 16:9 | 2400 × 1350 | Dogs on the right; uncluttered space on the left for the headline. Keep key subjects within the central crop on mobile. | Required |
| 02 | Home / Introduction | A moment at the foundation | 4:3 | 1200 × 900 | A candid, welcoming view of the foundation. Keep the subject away from the edges. | Required |
| 03 | Home / Our work | The foundation’s work with dogs | 4:3 | 1200 × 900 | An authentic activity approved by VSF, with a clear central subject. | Required |
| 04 | Home / Cat welfare partner | Cats from our independent partner | 4:3 | 1200 × 900 | Partner-supplied photograph; leave room around the cats for responsive cropping. | Required |
| 05 | About / Hero | Foundation or shelter setting | 16:9 | 1920 × 1080 | Wide setting with text-safe space. | Required |
| 06 | About / Work | People and animals at the foundation | 4:3 | 1200 × 900 | Obtain consent for identifiable people. | Required |
| 07 | Adopt / Introduction | A VSF dog | 4:3 | 1200 × 900 | General adoption imagery, not an individual listing. | Required |
| 08 | Cats / Hero | Secondary partner’s cats | 16:9 | 1920 × 1080 | Partner-approved photograph with text-safe space. | Required |
| 09 | Cats / Activities | Partner-approved activity | 4:3 | 1200 × 900 | Use only once the partner has confirmed the activity. | Optional |
| 10 | Donate / Supporting image | Foundation dogs | 4:3 | 1200 × 900 | Warm, respectful image; no implied financial outcome. | Optional |

## Assigning a supplied photograph

1. Find its permanent ID in `src/config/images.ts`.
2. Put an optimised, approved image under `src/assets/photographs/` and import it into the registry. Set the matching `src` to that import.
3. Supply descriptive `alt` text; use an empty string only when the image is intentionally decorative.
4. Preserve the ID and intended subject. Update sizing metadata to match the real asset dimensions. Check object-fit cropping on desktop and mobile.
5. Recheck hero contrast against the actual photo before approval. A dark overlay is already applied when a real homepage hero image is assigned.

The component swaps the placeholder for an image automatically, reserves aspect ratio, and lazy-loads non-hero images. No responsive variants are generated yet; add srcset when actual photographs and crops are supplied. Contact has no photograph slot, intentionally.
