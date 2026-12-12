+++
title = "PicTile"
icon_dir = "/icons/pictile"
lang = "en"
url = "/en/project/pictile/"
description = "A lightweight native Mac app for screenshots, screen recording, pinned images, offline OCR, browsing, annotation and collages. Everything runs locally."
date = 2026-11-29 00:00:00+08:00
weight = 1
comments = true
commentsTitle = "Feedback and comments"
joplin_id = "f0d7838e4a2e4b489af7b45bd66eb4d4"
source_url = "https://zengrong.net/en/project/pictile/"
lastmod = "2026-12-12T21:23:46.807000+08:00"

[menu.main]
parent = "projects"
weight = 1

[product]
icon = "/pictile-icon.png"
tagline = "Capture screenshots, record your screen, browse videos and annotate images on Mac"
version = "26.50.7"
size = "5.4 MiB ZIP"
system = "macOS 15.0+ · Apple Silicon"
feature_grid = true
badges = [
    "macOS 15.0+",
    "Apple Silicon",
    "Works offline",
    "Free",
]
aid_download_id = "148"
aid_download_r = 1
download_label = "Download PicTile for free"
download_pending_label = "Installer coming soon"
quick_links = [
    { label = "Features", href = "#features" },
    { label = "Tips and tricks", href = "#tips-and-tricks" },
    { label = "FAQ", href = "#faq" },
    { label = "Release notes", href = "#release-notes" },
    { label = "Feedback", href = "#comments" },
]

[joplin_resources]
":/4adbceadf93f4b47b5aed62a68aabb01" = "/pictile-feat-lightweight.svg"
":/d49229d9518e4c0c8bbaf6528c37cf02" = "/pictile-feat-capture.svg"
":/bdc712ac1ec74a0b89f10aff22c9a831" = "/pictile-feat-ocr.svg"
":/ed7c5e671a964a9ea12e5540954c2159" = "/pictile-feat-pin.svg"
":/10fc582e42fc44f2beb56b4e3df4ef60" = "/pictile-feat-annotate.svg"
":/92bf6fc773994802b7c0fc9c3ca6c0ab" = "/pictile-feat-ruler.svg"
":/9f28bd77c23642eab4ea61885cf1aabf" = "/pictile-feat-browse.svg"
":/9a82c49b31224a10883aee17b9ebeb51" = "/pictile-feat-collage.svg"
":/2f527f095f1643dcaca1fb83c3bef4fe" = "/pictile-feat-export.svg"
":/39faaa8158ff459d852d52a808312e6d" = "/pictile/intro.mp4"
":/cb316b402a614e858ef4bf3cd6a5ba0c" = "/pictile-feat-chat-privacy.svg"
":/f6e02dc9331346949b8b8856d064cab2" = "/pictile/intro-v2.mp4"
":/5507616515754afcb0eeb1a3c93ea816" = "/pictile/intro-v3-en.mp4"
+++

{{< article-toc >}}

PicTile brings screenshots, screen recording, pinned images, offline text recognition, browsing, annotation, stitching and collages into one native Mac app. It works offline, requires no account and needs no Accessibility permission.

{{< video src="/pictile/intro-v3-en.mp4" >}}

## Features

### Lightweight and native

![Native Mac app](/pictile-feat-lightweight.svg)

Built with Swift 6 and Apple frameworks, PicTile is optimized for Apple Silicon. Images stay on your Mac. The app supports light and dark appearances and Liquid Glass on macOS 26 or later.

### Capture a region or window

![Screen capture](/pictile-feat-capture.svg)

Press `⇧⌘1` to freeze your displays and select a region with an `11×11` pixel loupe. Press `Space` to capture a window with or without its shadow. You can also set a capture delay. Scroll up or down inside a selection to capture a whole conversation or web page in one image.

### Blur identifying details in chat screenshots

![Chat bubble with a pixelated avatar](/pictile-feat-chat-privacy.svg)

Before you share a conversation, PicTile can find avatars, sender names and chat titles on your Mac, including those in a desktop chat sidebar. It covers them in dark gray by default. You can also use pixelation, Gaussian blur or Smart Erase. Each cover stays editable, and pressing `⌘Z` once undoes the whole batch.

### Recognize text offline

![Offline text recognition](/pictile-feat-ocr.svg)

Press `⇧⌘2` and select a region to copy text you cannot select normally. Apple Vision recognizes English and both simplified and traditional Chinese entirely on your Mac.

### Pin images above other windows

![Pinned images](/pictile-feat-pin.svg)

Press `⌘P` to pin an image. Keep several pins open, scroll or pinch to zoom from 25% to 400%, and hold Option while scrolling to adjust opacity. Double-click a pin to edit it again.

### Edit annotations at any time

![Editable annotations](/pictile-feat-annotate.svg)

Add arrows, text and numbered callouts, highlight an area, apply a mosaic or smart erase, or draw attention with a magnifier or spotlight. You can revisit annotations and undo a gradient background frame.

### Measure pixels and sample colors

![Ruler and color sampler](/pictile-feat-ruler.svg)

Press `2` or `3` for a horizontal or vertical ruler that snaps to edges and measures gaps in pixels or Retina points. Hover over the canvas and press `Tab` to copy a pixel color in one of seven formats.

### Browse and transform images

![Image browser](/pictile-feat-browse.svg)

Press `⌘1` for a full-width thumbnail grid, `Space` for a large preview, or `Enter` for a black full-screen view. Animated GIFs play in the viewer. Press `⌘2` to crop, cut a circle, straighten, rotate or resize with a choice of algorithms.

### Stitch images or use one of 78 collage layouts

![Stitching and collages](/pictile-feat-collage.svg)

In Stitch (`⌘3`), arrange images vertically, horizontally or in a grid, then drag to reorder them. In Collage (`⌘4`), choose from 78 regular and freeform templates for two to nine images. Drag dividers and vertices to adjust the proportions.

### Export in six formats

![Image export](/pictile-feat-export.svg)

Export PNG, WebP, AVIF, HEIC, JPEG or TIFF. Compare file sizes live and use the built-in PNGQuant compression. Saving in place with `⌘S` preserves your `⌘Z` undo history.

## Tips and tricks

### Record a walkthrough

Press `⇧⌘1` and drag over an area, or press Space and point to a window. Press `R` to prepare the recording, choose system audio or a microphone in the sound panel, then press Return to start. For a few seconds to prepare, turn on the toolbar timer first. To record a whole display, choose Record Display from the menu.

Drag the double-line handle on the selection border to move the recording area while keeping its dimensions fixed. Use the menu bar timer to pause, resume or stop. By default, PicTile saves the MP4 in `~/Movies/PicTile/` and selects it in Browse when you stop.

### Browse videos and save favorites

Videos appear alongside images in the grid, with durations on their thumbnails. In a large preview or full screen, press Space to play or pause and use the arrow keys to switch files. Press `*` to add a file or folder to Favorites in the sidebar.

### Fine-tune a capture region

While dragging, hold Space to move the selection, Shift for a square, or Option to resize around the center. After releasing the pointer, use the arrow keys to nudge by one point or Shift and an arrow to move ten points. Hold `Z` to magnify the area around the pointer, scroll to adjust the zoom and release the key to return to the original scale.

### Capture a whole conversation or a long web page

Press `⇧⌘1`, select the chat history or page content, then scroll up or down inside the selection. When you revisit captured content, the preview follows your position. The image grows only when you scroll past either end. Press `Esc` to pause, `C` to resume, `⌘C` to copy the entire image or `Enter` to open it in the editor.

### Hide names and avatars before sharing a chat

In the editor, press `B` and open **Chat Privacy**. To scan only part of a conversation, select that area with `V` first. Review the areas already covered, click dashed boxes to confirm suggestions and drag to cover anything the scan missed. For a recurring avatar or name, choose **Find Matches**, click a sample and confirm the matches before applying the edits.

### Window capture shortcuts

Press `⇧⌘1`, then Space to enter window mode. Hover over a window and press `⌘C` to copy, `⌘P` to pin, `⌘T` to recognize text offline, or `⌘S` to save.

### Copy a color from the canvas

In Edit, hold Option for the pixel loupe and press Tab to copy the current color. Click the bottom bar to switch among seven formats, including HEX, RGB, HSL and SwiftUI.

### Zoom in and keep the same line width

Press `⌘+` to zoom in before drawing an arrow next to small text. Arrows keep the same thickness as you zoom. A width of 4 gives you 4 pixels on a regular image or 8 pixels on a 2× PicTile capture sent directly to Edit.

Press `+` or `=` to increase the width and `-` to decrease it. With one annotation selected, the keys adjust that annotation. With none selected, they set the next stroke. The same keys change the font size for text and the brush width for the highlighter (`H`). One press of `⌘Z` undoes a quick series of changes to the same setting on a selected annotation.

The capsule outline shows where the highlighter will land. It defaults to bright yellow at 25% opacity. Hold Shift to draw straight across a line of text.

### Browse a folder of portrait images

When most images are tall, Browse narrows the columns to fit more thumbnails in each row. Use `⌘+` and `⌘-` to zoom the grid from 60% to 400%, or press `⌘0` to reset it. Press `I` to copy the filename, folder path or full file path from the info panel.

### Put a label outside the image

Drag the midpoint of an arrow (`A`) or line (`L`) to bend it. Numbered markers (`C`) start as teardrops. Drag the tip to point it, or select the marker and press Return to change the number. Text (`T`) supports multiple lines and switches between a bubble and plain text.

If the screenshot is crowded, move the label outside the image and point back at the detail. The canvas expands to include the label when you copy or export. Move the label back or delete it and the canvas shrinks again. The extra space is transparent when the background is off.

### Apply a transform with Return

Resize opens in Percentage mode. Drag the slider, choose a preset, or switch to pixels and enter dimensions to preview the result on the canvas. Click Apply to resample the image at the new size.

When cropping, rotating, straightening or resizing, press Return to apply the values you just entered. The first press of Esc after that resets the tool and leaves the window open. Press `⌘Z` to undo the transform and edit the original annotations again.

### Drag a lossless PNG from the title bar

Drag the button beside PicTile in the main title bar, or the hover button at the top right of a pin, straight into WeChat, Lark or a document. There is no need to save a file first.

### Combine screenshots and annotate the result

In Browse (`⌘1`), move with the arrow keys or `H/J/K/L` and press `X` to select images. Press `⌥⌘3` to append them to Stitch or `⌥⌘4` to fill empty Collage cells. Both shortcuts also work in Edit. To send just part of the canvas, select it first. The selection includes its annotations and background.

Press `E` in Stitch or Collage to annotate the result in Edit. PicTile asks before replacing unsaved edits.

### Hide the window or quit

Esc first handles any active input, tool or selection. With menu bar mode enabled, hiding the window keeps your work ready. Press `⌥⌘P` to bring it back. Closing the editor copies the whole canvas by default. You can turn this off in General settings. Press `⌥⌘Q` to quit.

## FAQ

### Is PicTile free? Does it upload images?

PicTile is free and works entirely offline. It has no accounts, analytics or cloud endpoints. Screenshots and recognized text stay on your Mac.

### What if macOS cannot verify the developer?

The ZIP includes a guide called *Read Me First - Developer Cannot Be Verified*. This release is locally signed and has not been notarized. Gatekeeper may block the first launch. The following options apply to your copy of PicTile:

- **System Settings** — Drag PicTile.app to Applications, double-click it once and dismiss the message with Done. Under System Settings → Privacy & Security, click Open Anyway.
- **Terminal** — Run the following commands:

```bash
xattr -cr /Applications/PicTile.app
open /Applications/PicTile.app
```

If macOS reports a signature verification failure, the project also provides this command: `codesign --force --deep --sign - /Applications/PicTile.app`.

### Which permissions are required? What if capture stops working after an update?

For screenshots, screen recording and OCR from the screen, allow Screen & System Audio Recording in System Settings → Privacy & Security. To record narration, also allow microphone access. Global shortcuts work without Accessibility access.

If recording permission is enabled but PicTile still cannot capture after an update, reset the permission and enable it again:

```bash
tccutil reset ScreenCapture net.zengrong.pictile
```

### How do I open images or videos in PicTile from Finder?

In **Settings → Viewing**, choose the image or video tab, select formats and set PicTile as the default app. Each tab remembers its selections. Changes apply only to the current tab. To switch images back, select the image formats assigned to PicTile and click **Restore to Preview**.

### Which Macs are supported?

PicTile requires macOS 15 or later on Apple Silicon (M1 or newer, arm64). It uses native Liquid Glass on macOS 26 or later. Intel Macs are currently unsupported.

### How do Save and Export differ?

When editing a local image, `⌘S` overwrites it in its original format and preserves undo history. For a screenshot or clipboard image, Save opens the export window. Use `⌘E` to choose a folder, filename, format and compression settings.

### How do I preview design files, game textures or a multipage PDF?

In Browse, open a PSD to see its composite image or a game texture such as DDS, KTX/KTX2, ASTC, PKM or PVR to see its highest-resolution 2D surface. The thumbnail grid shows the first page of a PDF. In large preview or full screen, use the buttons beside the page number to turn pages. The left and right arrow keys switch files. Copy, Edit and Export use the current page.

### How do I switch between English and Chinese?

Open General settings and choose English, Simplified Chinese or the system language. Quit and relaunch PicTile to apply your choice.

### Where can I report a bug or suggest a feature?

Leave a message under [Feedback and comments](#comments). In **Settings (`⌘,`) → About**, click the copy button beside Commit to paste the version and commit together, for example `26.50.7 (51934c3)`.

## Release notes

### v26.50.7 (2026-12-12)

- Record an area, a window or a full display with system audio and microphone input. Set separate countdowns for screenshots and recordings in Settings → Capture. Choose the output folder, codec, frame rate and bitrate in Save.
- Browse now plays videos and supports favorites. Set default apps separately for images and videos.
- Enter exact pixel dimensions when selecting or cropping. Drag a selection into a separate image layer in Edit. Annotation tools remember their last settings.

### v26.50.6 (2026-12-11)

- Use Settings → Associations to set PicTile as the default app for eight image formats or switch selected formats back to Preview.
- Resize previews percentage and pixel adjustments on the canvas before you apply them.

### v26.50.5 (2026-12-08)

- The thumbnail grid adapts column width to the images in each folder and zooms up to 400%. Copy filenames and paths from the info panel.
- New annotations keep their size as you zoom. Use the plus and minus keys to adjust line width, font size, pixelation strength and other settings. Hold Command with those keys to zoom the canvas.
- The translucent highlighter previews its coverage before you draw. Freehand drawing uses a pen tip cursor.
- The ZIP includes release notes in English and Chinese. See `Whats-New.txt` for the adjustment increments for each tool.

### v26.49.4 (2026-12-05)

- The canvas expands to fit annotations outside the image. Text and numbered callouts have retractable pointers. Outlines, shadows and editing previews have also been updated.
- Send images from Browse or Edit to Stitch or Collage, then press `E` to edit the result. PicTile asks before replacing unsaved work.
- Press Return to apply a transform. The first press of Esc afterwards keeps the result and the window open.
- Copy the version and commit together from About. The ZIP includes first-launch instructions in English and Chinese.

### v26.49.3 (2026-12-02)

- Copy or export Retina captures at 1× while keeping full resolution for editing and OCR. New annotations scale with the canvas zoom when you start drawing.
- Capture and Browse show dimensions and shortcuts beside the selection. Press `?` to hide the hints. Press Esc during a window preview to cancel and keep the clipboard intact.
- Press `S` in the Browse grid to focus folders, or use comma and period to switch between sibling folders. In Collage, double-click a divider to restore it. Both dragging and restoring dividers support undo.

### v26.49.2 (2026-11-30)

- **Scrolling capture** extends a single image in either direction. PicTile aligns the scrolling content even when the selection includes a fixed sidebar or message input field.
- **Chat Privacy** finds identifying details locally. Review each suggestion, draw a cover by hand or find repeated items from a sample. Each cover stays editable after you apply it, and one undo removes the whole batch.
- **File previews** now include PSD composites, static SVG, TGA, static JXL and multipage PDF. Turn to a PDF page to copy, edit or export it. Supported game textures include DDS, KTX/KTX2, ASTC, PKM, PVR and ATC in DDS or KTX 1 containers.
- **Copy on close** is available for capture selections, pins, the editor, scrolling previews, stitched images and collages. You can turn it off in General settings.

### v26.48.1 (2026-11-29)

First public milestone:

- **Capture, pinning and OCR** — Freeze multiple displays, capture windows, recognize Chinese and English locally with Apple Vision, and pin multiple images. Global shortcuts work without Accessibility permission.
- **Browse and Edit** (`⌘1` / `⌘2`) — Full-width thumbnail grid, black full-screen viewer, animated GIFs, 13 non-destructive annotation tools, pixel rulers, seven color formats, five geometric transforms and two-level undo history.
- **Stitch and Collage** (`⌘3` / `⌘4`) — Stitch in multiple directions and drag to reorder. Choose from 78 regular and freeform layouts for two to nine images, with adjustable dividers and vertices.
- **Export and appearance** — Six export formats with integrated libwebp and pngquant, a four-page settings window, UTS #35 naming templates, light and dark themes, and native Liquid Glass on macOS 26 or later.
