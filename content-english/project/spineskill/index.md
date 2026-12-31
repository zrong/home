+++
title = "Spine Skill"
slug = "spineskill"
description = "Video to Spine, sprite timing and outfit reuse with three examples from the WeChat Mini Game 《末日公路》."
lang = "en"
url = "/en/project/spineskill/"
date = 2026-12-30 22:00:00+08:00
lastmod = "2026-12-31T11:34:41.313000+08:00"
weight = 3
comments = true
joplin_id = "f25cdaa9de8e47aab31afd7a82a05bc0"
source_url = "https://zengrong.net/en/project/spineskill/"

[menu.main]
parent = "projects"
weight = 3

[joplin_resources]
":/1d7d3403aa9848bfb9a08af0332469d8" = "/spineskill/drone.webp"
":/92abef8302104f2f82d6236b40cf569b" = "/spineskill/flow-en.svg"
":/f2a683c3b8204c79ad059c052256d356" = "/spineskill/baizhi.webp"
":/0eed8cca770a4590bbb2e4a5620b72a4" = "/spineskill/wenruan.webp"
":/85ef4f149d9b453b9e29315f7b90d664" = "/gh_523e8d6424c0_430-b09e2be435.jpg"
+++

Spine Skill includes three packages. Select clips once and use them for both skeletal and frame animation.

All footage and animations here come from 虎澈游戏’s interactive video game 《末日公路》. Scan the code with WeChat or search for **末日公路** in WeChat Mini Games to play.

![WeChat QR code for 《末日公路》](/gh_523e8d6424c0_430-b09e2be435.jpg)

| Task | What you can do | Required Skills |
| --- | --- | --- |
| Video → Spine | Separate parts, rig them and fit the motion to the footage. | video2action + spine |
| Frames → Spine | Recreate motion from transparent frames, preserving timing and anchors. | video2action + spine |
| Video → frames | Extract and matte frames with external tools, then set holds. | video2action + video2frame |
| Spine → new skin | Reuse the rig and actions with new character artwork. | video2action + spine |
| Spine export | Build Spine 3.8 JSON, atlas and PNG directly from parts, rig and motion data. | video2action + spine |
| Find action ranges | Mark start and end times, key poses and events across one or more clips. | video2action |
| Get motion suggestions | Suggest timing, loop points, transitions and retakes. | video2action |
| Artwork → video | Plan actions and timing, then use an external video service after approving the cost. | video2action |
| Edit frame sequences | Use source records to reduce frames, retime poses and align feet. | video2action + video2frame |
| Compare and inspect | Sync all three views. Check holds, atlas parts and motion data size. | video2action |

![Green-screen footage on the left, the Spine rig on the right](/spineskill/drone.webp)

[Compare the drone and the rig](/spine-viewer/?case=drone&lang=en)

Play Attack at 0.25× and count the three flashes under the nose. To turn that burst into a single shot, choose the wind-up and recovery before rigging.

[Download and installation](#download-and-installation)

{{< article-toc >}}

## Three Skills, one clip selection

![Video analysis feeds either frame selection or rigging. Existing frames can go straight to Spine.](/spineskill/flow-en.svg)

- **video2action** selects clips from one or more videos. Keep the footage alongside `actions.json`, which records boundaries, key poses, events and loops.
- **video2frame** selects drawings, positions them and sets hold times. It works well for hand-drawn effects and extreme deformation.
- **spine** handles parts, bones, meshes and animation. You can adjust the drone's bounce independently of rotor speed.

Both spine and video2frame require a matching release of video2action. Name just one Skill in your prompt. It calls its dependencies automatically. Install all three to produce both outputs from one video.

## Drone · video to Spine

In [Analysis](/spine-viewer/?case=drone&lang=en&panel=events), pause on the second flash of the 2.83-second attack. Step through the surrounding frames to leave time for the body to settle. The demo keeps the burst. This prompt requests one shot.

> Use $spine to turn this drone video into a Spine animation. It shows the drone idling, moving and attacking. Change the three-shot burst to a single shot and keep the other movements as close to the original as possible. Take a look at the video and suggest a plan. Wait for my approval before you start.

For a drawing without motion, plan the clips first. Generating footage requires a separate service.

> Use $video2action to design idle, move and attack animations for the character in this drawing. Based on the character’s appearance and personality, suggest how each action should look and how long it should last. Show me the plan and estimated cost before generating the video. Wait for my approval.

## Baizhi · video to frames

![Baizhi in the vehicle battle, with her idle sequence](/spineskill/baizhi.webp)

[Compare Baizhi's idle loop](/spine-viewer/?case=baizhi&lang=en)

The vehicle-battle canvas measures 202 × 248. [Timing](/spine-viewer/?case=baizhi&lang=en&panel=frames) shows 12 idle frames held for about 208 ms each, totaling 2.5 seconds.

**Give the programmer both the frame count and duration.** At 12 fps, Baizhi would breathe 2.5 times as fast. Conversely, 10 drawings can fill 16 ticks in a second by holding some poses longer.

> Use $video2frame to turn the idle motion in this video into a frame animation. Remove the green background and make the loop feel natural, with no jitter. Watch the clip and suggest how many frames to keep and how long the loop should be. Show me the result next to the original video.

The set has 42 frames. Left attack (10), right attack (6) and victory (14) are shown as frame sequences only. **Pending: matching source videos for these three actions.** Only idle has a video comparison.

With transparent PNGs and source records, resume from `sheet.json`.

> Use $video2frame to adjust this attack. The wind-up feels too short, so the hit lacks power. What would you change? Try to keep the strike speed and recovery as they are. Show me the two versions side by side.

## Existing frames to Spine

Try a turn first. An obscured arm may need redrawing, and a wide turn can require attachment swaps or local rig changes.

Give spine the sequence and animation settings. Include canvas dimensions, offsets and anchors for trimmed images. For PNGs alone, specify order, timing and loops.

> Use $spine to turn this frame sequence into a Spine animation. Keep the original motion and timing as closely as you can. Look at the artwork and suggest how to separate the parts and set up the bones. Start with one attack and show it alongside the original. Wait for my approval before working on the other actions.

## Wenruan · one rig, two outfits

![Wenruan's reference video and two vehicle-battle outfits](/spineskill/wenruan.webp)

[Compare Wenruan's outfits](/spine-viewer/?case=wenruan&lang=en)

Only the standard outfit has reference footage. Phones show both outfits first. Tap Switch pair to include video.

Pause the 2.5-second Victory clip with her hand raised. Compare the wrist, waist and hem. Select a part on the [148 × 181 atlas](/spine-viewer/?case=wenruan&lang=en&panel=atlas) or by name below. The outline and animation highlight follow your selection. Check Isolate to watch it alone.

> Use $spine to give Wenruan a new outfit. Here’s her Spine animation in the standard outfit and the artwork for Night Butterfly. Keep her movements the same. Tell me which parts you can reuse and which you’ll need to remake. When you’re done, play both outfits in sync so I can compare them.

An unchanged weapon and grip favor reuse. A new ribbon may need extra bones.

## Inspecting the result

- [Drone boundaries](/spine-viewer/?case=drone&lang=en&panel=video) use source time. Playback starts at zero and matches relative progress. Teaching markers identify poses. Check projectile and damage events in the game.
- Step through [Baizhi's frames](/spine-viewer/?case=baizhi&lang=en&panel=frames) to check feet and grip. Use the checkerboard to inspect edges.
- [Wenruan's motion data](/spine-viewer/?case=wenruan&lang=en&panel=motion) measures actual JSON bytes. Compare [file sizes](/spine-viewer/?case=wenruan&lang=en&panel=size). Both skeletons outweigh their PNGs.

Focus the player. Space toggles playback, arrows step by image or 1/24 second for Spine, and I inspects resources. Open the standalone view to share.

These demos are read-only. The bundled player compares footage, frames and Spine together. To view sprites alone, prepare a playback manifest with video2action.

## Download and installation

To join 胡扯 VIP, see [this paid WeChat article](https://mp.weixin.qq.com/s/uaMgX8urU_HnRArtyYtIxA). After paying, add 曾老师 on WeChat so he can invite you to the group.

Install [video2action](https://zengrong.net/vip/res/149), then add [video2frame](https://zengrong.net/vip/res/150) or [spine](https://zengrong.net/vip/res/147).

Extract all packages under one project's `.agents/skills/` and check for `.agents/skills/spine/SKILL.md`.

Install Python 3.13 or later, uv, FFmpeg and FFprobe. Follow each README's checks. Once you see `ready: true`, rebuild, package and preview the Mantis King example.

## Licensing and delivery

Analyzing existing footage requires no video generation purchase. Configure matting, touch-up and generation tools separately. Check each LICENSE. The bundled Spine runtime requires a valid Spine Editor license.

Specify native `.spine` delivery separately and verify editor import. Runtime files are JSON, atlas and PNG. Test playback, performance and events in the target engine on a phone, including the drone's actual projectile count.
