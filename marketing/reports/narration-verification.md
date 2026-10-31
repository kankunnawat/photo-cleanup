# Narration verification

Real narration replaces generated speech.
No music bed was available locally.
The render adds one second before narration and one second after its source duration.

Silencedetect used -30 dB and 0.18 seconds minimum silence.
P1 sentence starts in source seconds: 0.202, 1.953, 3.804, 6.191, 7.982.
P5 phrase starts in source seconds: 0, 1.580, 4.275, 5.827, 9.821, 11.201, 13.764.
Scene boundaries follow the relevant sentence starts plus the lead.
Subtitles retain the exact scripts.

TypeScript passes.
Both files contain H.264 video at 1080 by 1920 pixels and AAC audio.
P1 container duration is 12.458667 seconds.
P5 container duration is 17.621333 seconds.
Review-kit decoded all 372 P1 frames and all 527 P5 frames.
Its strict audio check reports a 42.667 millisecond offset for both outputs against the delayed source.
That offset remains a limitation; sentence alignment is approximate to that amount.
Filmstrips were inspected with view_image.
The phone captures retain their full frame with side margins.
Captions stay within the lower safe area.
The P5 ending uses a text card because no real iCloud Settings capture exists.
The P1 overview samples omit the short left-swipe scene; scene hit frames provide additional evidence.
