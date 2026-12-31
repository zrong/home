+++
title = "Spine Skill"
slug = "spineskill"
description = "Turn video into Spine animation automatically and use character art to create new skins."
lang = "en"
url = "/en/project/spineskill/"
date = 2026-12-30 22:00:00+08:00
lastmod = "2026-12-31T13:52:29.887000+08:00"
weight = 3
comments = true
joplin_id = "f25cdaa9de8e47aab31afd7a82a05bc0"
source_url = "https://zengrong.net/en/project/spineskill/"
featureImage = "/spineskill/drone.webp"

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

Last month I published a paid WeChat article, [How I used AI to convert video to Spine automatically, cut file size by 76% and build a package in 20 minutes](https://mp.weixin.qq.com/s/uaMgX8urU_HnRArtyYtIxA).

If you paid for the article, you may have noticed I used the wrong QR code. **You can also find my contact details in the WeChat account menu.** Join the group to download Spine Skill.

Spine Skill now handles character animation, too. Its three tools let you select a motion once and turn it into both a Spine animation and a frame sequence.

Here’s how an outfit change works for Wenruan, a popular character in 《末日公路》.

## Wenruan · one rig, two outfits

{{< spine-demo case="wenruan" poster="/spineskill/wenruan.webp" alt="Wenruan in the reference video and in the Standard and Night Butterfly vehicle-battle outfits" >}}

[Compare Wenruan's outfits](/spine-viewer/?case=wenruan&lang=en)

The video shows only the standard outfit. Wenruan wears a skirt in that version and shorts in the new Night Butterfly skin.

Both Victory animations last 2.5 seconds. Pause when her hand reaches its highest point and check the wrist, waist and hem.

You can reuse the motion if the weapon and grip stay the same. A long ribbon on a new outfit needs extra bones.

Select a part on the [148 × 181 atlas](/spine-viewer/?case=wenruan&lang=en&panel=atlas) or by name below. The outline and animation highlight follow your selection. Check Isolate to watch it alone.

> Use $spine to give Wenruan a new outfit. Here’s her Spine animation in the standard outfit and the artwork for Night Butterfly. Keep her movements the same. Tell me which parts you can reuse and which you’ll need to remake. When you’re done, play both outfits in sync so I can compare them.

All footage and animations here come from 虎澈游戏’s interactive video game 《末日公路》. Scan the code with WeChat or search for **末日公路** in WeChat Mini Games to play.

![WeChat QR code for 《末日公路》](/gh_523e8d6424c0_430-b09e2be435.jpg)

{{< article-toc >}}

## Three Skills, one clip selection

![Video analysis feeds either frame selection or rigging. Existing frames can go straight to Spine.](/spineskill/flow-en.svg)

- **video2action** selects clips from one or more videos. Keep the footage alongside `actions.json`, which records boundaries, key poses, events and loops.
- **video2frame** selects drawings, positions them and sets hold times. It works well for hand-drawn effects and extreme deformation.
- **spine** handles parts, bones, meshes and animation. You can adjust the drone's bounce independently of rotor speed.

Spine and video2frame both depend on video2action. Name just one Skill in your prompt. It calls the others as needed.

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

[Download and installation](#download-and-installation)

## Baizhi · video to frames

Here’s how we turned Baizhi’s idle motion in 《末日公路》 into a frame sequence.

The vehicle-battle canvas measures 202 × 248. [Timing](/spine-viewer/?case=baizhi&lang=en&panel=frames) shows 12 idle frames held for about 208 ms each, totaling 2.5 seconds.

{{< spine-demo case="baizhi" poster="/spineskill/baizhi.webp" alt="Baizhi’s idle video and transparent frames for vehicle battles" >}}

[Compare Baizhi's idle loop](/spine-viewer/?case=baizhi&lang=en)

**Give the programmer both the frame count and duration.** At 12 fps, Baizhi would breathe 2.5 times as fast. If you’re unsure about the timing, ask the Skill to analyze the clip and recommend settings.

> Use $video2frame to turn the idle motion in this video into a frame animation. Remove the green background and make the loop feel natural, with no jitter. Watch the clip and suggest how many frames to keep and how long the loop should be. Show me the result next to the original video.

Once you have the frames, you can ask the Skill to adjust the timing.

> Use $video2frame to adjust this attack. The wind-up feels too short, so the hit lacks power. What would you change? Try to keep the strike speed and recovery as they are. Show me the two versions side by side.

## Drone · video to Spine

Wenruan uses this drone as a weapon in 《末日公路》.

The three-shot burst lasts about 2.83 seconds. To make it a single shot, open [Analysis](/spine-viewer/?case=drone&lang=en&panel=events) and find the second blue flash. Step backward and forward to find the wind-up and recovery. Allow time for the drone to return to its idle pose.

{{< spine-demo case="drone" poster="/spineskill/drone.webp" alt="Green-screen drone footage on the left and the Spine animation on the right" >}}

[Compare the drone and the rig](/spine-viewer/?case=drone&lang=en)

Give the clip to Spine Skill and ask it to analyze the motion.

> Use $spine to turn this drone video into a Spine animation. It shows the drone idling, moving and attacking. Change the three-shot burst to a single shot and keep the other movements as close to the original as possible. Take a look at the video and suggest a plan. Wait for my approval before you start.

If you have only the artwork, video2action can help you plan the movements.

> Use $video2action to design idle, move and attack animations for the character in this drawing. Based on the character’s appearance and personality, suggest how each action should look and how long it should last. Show me the plan and estimated cost before generating the video. Wait for my approval.

## Existing frames to Spine

I recommend starting with a move like a turn, where one body part hides another. You may need to draw the arm behind the character’s back. A wide turn can require swapping attachments and rebuilding part of the rig.

Give Spine Skill the transparent frames and animation settings and ask it to identify any extra work.

> Use $spine to turn this frame sequence into a Spine animation. Keep the original motion and timing as closely as you can. Look at the artwork and suggest how to separate the parts and set up the bones. Start with one attack and show it alongside the original. Wait for my approval before working on the other actions.

## Inspecting the result

- [Drone boundaries](/spine-viewer/?case=drone&lang=en&panel=video) use source time. Playback starts at zero and matches relative progress.
- Step through [Baizhi's frames](/spine-viewer/?case=baizhi&lang=en&panel=frames) to check feet and grip. Use the checkerboard to inspect edges.
- [Wenruan's motion data](/spine-viewer/?case=wenruan&lang=en&panel=motion) measures actual JSON bytes. Compare [file sizes](/spine-viewer/?case=wenruan&lang=en&panel=size). Both skeletons outweigh their PNGs.

Focus the player. Space toggles playback, arrows step by image or 1/24 second for Spine, and I inspects resources. Open the standalone view to share.

The web player is a simplified version. The player bundled with the Skills has more features.

## Download and installation

To join 胡扯 VIP, see [this paid WeChat article](https://mp.weixin.qq.com/s/uaMgX8urU_HnRArtyYtIxA). After paying, add 曾老师 on WeChat so he can invite you to the group.

Install [video2action](https://zengrong.net/vip/res/149), then add [video2frame](https://zengrong.net/vip/res/150) or [spine](https://zengrong.net/vip/res/147).

Extract all packages under one project's `.agents/skills/` and check for `.agents/skills/spine/SKILL.md`.

Install Python 3.13 or later, uv, FFmpeg and FFprobe. Follow each README's checks. Once you see `ready: true`, rebuild, package and preview the Mantis King example.

## Licensing and delivery

Analyzing existing footage requires no video generation purchase. Configure matting, touch-up and generation tools separately. Check each LICENSE. The bundled Spine runtime requires a valid Spine Editor license.

Specify native `.spine` delivery separately and verify editor import. Runtime files are JSON, atlas and PNG. Test playback, performance and events in the target engine on a phone, including the drone's actual projectile count.
