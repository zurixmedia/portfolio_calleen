# Asset Audit

Audit date: 2026-08-26

Image dimensions and sizes were read from the current files. Video duration was read through Windows Explorer metadata. Video stream dimensions and codec could not be confirmed because `ffprobe`/MediaInfo is not installed.

## Images

| Asset                                                         | Type |   Dimensions | Aspect Ratio | Size/Duration | Section                   | Purpose                     | Notes                                                                          |
| ------------------------------------------------------------- | ---- | -----------: | -----------: | ------------: | ------------------------- | --------------------------- | ------------------------------------------------------------------------------ |
| `assets/images/hero/hero-image.png`                           | PNG  |  2003 x 1731 |      1.157:1 |       5.40 MB | Hero                      | Static hero image           | Must not use video behavior or a play button; exact duplicate of profile image |
| `assets/images/profile/calleen-profile.png`                   | PNG  |  2003 x 1731 |      1.157:1 |       5.40 MB | Profile/contact           | Profile image candidate     | Exact byte-for-byte duplicate of hero image                                    |
| `assets/images/process/01-raw-footage.jpeg`                   | JPEG |   1080 x 616 |      1.753:1 |       0.04 MB | Editing Process           | Step 01 workflow screenshot | Lightweight                                                                    |
| `assets/images/process/02-cut-arrange.jpeg`                   | JPEG |    540 x 368 |      1.467:1 |       0.02 MB | Editing Process           | Step 02 workflow screenshot | Lightweight                                                                    |
| `assets/images/process/03-sound-effects.jpeg`                 | JPEG |    695 x 556 |      1.250:1 |       0.03 MB | Editing Process           | Step 03 workflow screenshot | Lightweight                                                                    |
| `assets/images/process/04-text-graphics.jpeg`                 | JPEG |    540 x 423 |      1.277:1 |       0.02 MB | Editing Process           | Step 04 workflow screenshot | Lightweight                                                                    |
| `assets/images/process/05-final-edit.jpeg`                    | JPEG |    735 x 585 |      1.256:1 |       0.02 MB | Editing Process           | Step 05 workflow screenshot | Lightweight                                                                    |
| `assets/images/selected-work/midnight-enigma-poster.png`      | PNG  |    952 x 538 |      1.769:1 |       0.57 MB | Selected Work             | Video thumbnail/poster      | Pair with local MP4                                                            |
| `assets/images/selected-work/focus-on-the-mission-poster.png` | PNG  |    950 x 538 |      1.766:1 |       0.41 MB | Selected Work             | Video thumbnail/poster      | Pair with local MP4                                                            |
| `assets/images/selected-work/shadows-of-dusk-poster.png`      | PNG  |    953 x 537 |      1.775:1 |       0.28 MB | Selected Work             | Video thumbnail/poster      | Pair with local MP4                                                            |
| `assets/images/creator-content/creator-01.png`                | PNG  |    417 x 563 |      0.741:1 |       0.21 MB | Creator Content           | Video thumbnail/poster      | Portrait orientation                                                           |
| `assets/images/creator-content/creator-02.png`                | PNG  |    418 x 468 |      0.893:1 |       0.17 MB | Creator Content           | Video thumbnail/poster      | Portrait orientation                                                           |
| `assets/images/creator-content/creator-03.png`                | PNG  |    413 x 562 |      0.735:1 |       0.25 MB | Creator Content           | Video thumbnail/poster      | Portrait orientation                                                           |
| `assets/images/creator-content/creator-04.png`                | PNG  |    416 x 473 |      0.880:1 |       0.18 MB | Creator Content           | Video thumbnail/poster      | Portrait orientation                                                           |
| `assets/images/creator-content/creator-05.png`                | PNG  |    417 x 568 |      0.734:1 |       0.31 MB | Creator Content           | Video thumbnail/poster      | Portrait orientation                                                           |
| `assets/images/promotion/ayra-heaven-cover.png`               | PNG  |    952 x 540 |      1.763:1 |       0.48 MB | Music & Content Promotion | Promotional edit visual     | Static evidence                                                                |
| `assets/images/promotion/ayra-heaven-analytics.png`           | PNG  |   572 x 1238 |      0.462:1 |       0.22 MB | Music & Content Promotion | Analytics screenshot        | Tall mobile screenshot                                                         |
| `assets/images/promotion/ayra-misunderstood-cover.png`        | PNG  |    973 x 970 |      1.003:1 |       0.58 MB | Music & Content Promotion | Promotional edit visual     | Near-square                                                                    |
| `assets/images/promotion/ayra-misunderstood-analytics.png`    | PNG  |   678 x 1465 |      0.463:1 |       0.29 MB | Music & Content Promotion | Analytics screenshot        | Tall mobile screenshot                                                         |
| `assets/reference/portfolio-ui-reference.png`                 | PNG  | 7168 x 21462 |      0.334:1 |      54.82 MB | Documentation             | Design reference            | Extremely large; keep outside production loading path                          |

## Videos

| Asset                                                  | Type |    Dimensions |  Aspect Ratio |   Size/Duration | Section         | Purpose                       | Notes                                                                                            |
| ------------------------------------------------------ | ---- | ------------: | ------------: | --------------: | --------------- | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `assets/videos/selected-work/midnight-enigma.mp4`      | MP4  | Not confirmed | Not confirmed | 3.98 MB / 00:20 | Selected Work   | Primary local playback source | Suitable candidate for poster, muted preview, and click-to-player flow; codec needs verification |
| `assets/videos/selected-work/focus-on-the-mission.mp4` | MP4  | Not confirmed | Not confirmed | 2.72 MB / 00:14 | Selected Work   | Primary local playback source | Same compatibility check required                                                                |
| `assets/videos/selected-work/shadows-of-dusk.mp4`      | MP4  | Not confirmed | Not confirmed | 7.25 MB / 00:38 | Selected Work   | Primary local playback source | Largest selected-work video; inspect bitrate and codec                                           |
| `assets/videos/creator-content/creator-01.mp4`         | MP4  | Not confirmed | Not confirmed | 5.74 MB / 00:38 | Creator Content | Primary local playback source | Same compatibility check required                                                                |
| `assets/videos/creator-content/creator-02.mp4`         | MP4  | Not confirmed | Not confirmed | 2.89 MB / 00:22 | Creator Content | Primary local playback source | Same compatibility check required                                                                |
| `assets/videos/creator-content/creator-03.mp4`         | MP4  | Not confirmed | Not confirmed | 2.72 MB / 00:18 | Creator Content | Primary local playback source | Same compatibility check required                                                                |
| `assets/videos/creator-content/creator-04.mp4`         | MP4  | Not confirmed | Not confirmed | 4.30 MB / 00:32 | Creator Content | Primary local playback source | Same compatibility check required                                                                |
| `assets/videos/creator-content/creator-05.mp4`         | MP4  | Not confirmed | Not confirmed | 3.52 MB / 00:24 | Creator Content | Primary local playback source | Same compatibility check required                                                                |

## SVG Icons

All five SVGs declare a 188 x 188 viewBox. `tiktok.svg`, `youtube.svg`, and `email.svg` are white social/contact marks. `arrow.svg` is a yellow right-pointing action arrow. `play.svg` is a white circular play mark with a dark translucent inner shape. No Instagram icon is present, which is consistent with the content rules.

## Findings

- Total current media inventory: 20 image/reference PNG or JPEG files, 8 MP4 videos, and 5 SVG icons.
- The reference image is the only obviously oversized image at 54.82 MB and 7168 x 21462 pixels. It should eventually be resized or kept out of the deployed asset path, but it was not modified during this audit.
- `hero-image.png` and `calleen-profile.png` are exact duplicates at 5.40 MB each. This is a likely future optimization target, pending confirmation of intended use.
- The remaining images are modest in size. The largest production images are the two 5.40 MB duplicates, followed by the 0.58 MB promotion cover.
- The largest video is `shadows-of-dusk.mp4` at 7.25 MB and 38 seconds. The full video set is 33.12 MB and should be checked for bitrate and streaming behavior before launch.
- All playable media is local MP4, so social embeds are not required for the planned architecture. MP4 is a browser-friendly container, but exact H.264/AAC or other stream codecs still need confirmation.
- No filenames are duplicated. The duplicate content is the hero/profile image pair. No unrelated assets were obvious from names or visual roles.
- The current tree has no `assets/videos/showreel.mp4`, no `assets/posters/` directory, and no showreel poster.
- `data/projects.js` references missing `assets/posters/*.webp` paths and currently lists only two projects, while three selected-work video/poster pairs exist. `data/content.js` contains social URLs and a tagline even though the brief says both data files are intentionally empty. These are documentation inconsistencies, not changes made in this stage.
- The reference visibly contains Instagram, year-based timeline copy, audience metrics, and promotional performance figures. Those observed reference elements must not be turned into site content unless verified separately; Instagram must be excluded under the current rules.
