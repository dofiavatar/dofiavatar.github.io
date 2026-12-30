<h1 align="center"><img src="assets/mark.svg" width="32" alt=""> DofiAvatar</h1>

<p align="center">
  <strong>Towards Cost-Efficient and Deployable Real-Time Avatar Generation</strong><br>
  AI Interaction Group, Douyin, ByteDance
</p>

<p align="center">
  <a href="#video-gallery">Video gallery</a> &nbsp;·&nbsp;
  <a href="#deployment">Deployment</a> &nbsp;·&nbsp;
  <a href="#method">Method</a> &nbsp;·&nbsp;
  <a href="#evaluation">Evaluation</a> &nbsp;·&nbsp;
  <a href="#citation">Citation</a>
</p>

DofiAvatar turns a single reference image into a performance. Speech and singing guide lip movement, facial expression, and gestures. Text instructions can direct an action, such as bringing a rose toward the camera, even as the video streams.

**DofiAvatar-5B** generates 832 × 480 video at **24 FPS on one Ascend 910B4** for an estimated **$0.005 per minute of video**. For offline production, **DofiAvatar-14B** renders 720p video in four denoising steps.

## Video gallery

<p align="center">
  <a href="assets/reels/review-R23-T12.mp4"><img width="31%" src="assets/reels/review-R23-T12.jpg" alt="Talking — a speaker addressing the camera"></a>
  <a href="assets/reels/review-R23-C09.mp4"><img width="10%" src="assets/reels/review-R23-C09.jpg" alt="Virtual character — a silver-haired character"></a>
  <a href="assets/reels/review-S04.mp4"><img width="32.4%" src="assets/reels/review-S04.jpg" alt="Singing — a vocalist by a window"></a>
  <a href="assets/reels/review-R23-A03.mp4"><img width="10%" src="assets/reels/review-R23-A03.jpg" alt="Virtual animal — a blue-eyed cat"></a>
  <a href="assets/reels/review-D14-I25.mp4"><img width="12.2%" src="assets/reels/review-D14-I25.jpg" alt="Text-guided motion — a woman holding a rose"></a>
</p>

<p align="center"><em>Select a frame to open the corresponding video.</em></p>

<details>
<summary><strong>Browse all 25 videos</strong> · Five examples per category</summary>

| Category | Examples |
| :--- | :--- |
| Talking | [Clip 1](assets/reels/review-R23-T12.mp4) · [Clip 2](assets/reels/review-R23-T06.mp4) · [Clip 3](assets/reels/review-R23-T04.mp4) · [Clip 4](assets/reels/review-R23-T09.mp4) · [Clip 5](assets/reels/review-R23-T13.mp4) |
| Singing | [Clip 1](assets/reels/review-S04.mp4) · [Clip 2](assets/reels/review-S05.mp4) · [Clip 3](assets/reels/review-S07.mp4) · [Clip 4](assets/reels/review-S08.mp4) · [Clip 5](assets/reels/review-S11.mp4) |
| Virtual characters | [Clip 1](assets/reels/review-R23-C19.mp4) · [Clip 2](assets/reels/review-R23-C01.mp4) · [Clip 3](assets/reels/review-R23-C02.mp4) · [Clip 4](assets/reels/review-R23-C09.mp4) · [Clip 5](assets/reels/review-R23-C16.mp4) |
| Virtual animals | [Clip 1](assets/reels/review-R23-A14.mp4) · [Clip 2](assets/reels/review-R23-A04.mp4) · [Clip 3](assets/reels/review-R23-A03.mp4) · [Clip 4](assets/reels/review-R23-A16.mp4) · [Clip 5](assets/reels/review-R23-A17.mp4) |
| Text-guided motion | [Rose](assets/reels/review-D14-I25.mp4) · [Basket](assets/reels/review-I48.mp4) · [Heart](assets/reels/review-V2-G07.mp4) · [Shush](assets/reels/review-G41.mp4) · [V sign](assets/reels/review-G09.mp4) |

</details>

**Interactive gallery.** This repository contains the project website and demo videos. To explore them locally, download or clone the repository and open `index.html` in a browser. Select a reference thumbnail to compare the input image with the generated performance. The text-guided examples also display the motion prompt.

## Deployment

The streaming model starts generating as audio arrives. The offline model takes the complete input and renders the sequence before playback.

| Model | Mode | Output at 24 FPS | Ascend 910B4 | RTF ↓ | Est. USD/min ↓ |
| :--- | :--- | ---: | ---: | ---: | ---: |
| **5B** | Streaming | 832 × 480 | 1 | **0.85** | **$0.005** |
| **5B** | Streaming | 1280 × 704 | 4 | 0.98 | $0.020 |
| **14B** | Offline | 1280 × 720 | 8 | 8.80 | $0.35 |

The real-time factor (RTF) is the ratio of inference time to video duration. At 0.85, the model takes about **51 seconds to generate a minute of video**. Table 3 of the technical report estimates compute costs using equivalent H20 rental rates.

## Method

- **Learning expressive motion.** Both models build on Wan 2.2 S2V. Progressive fine-tuning and preference optimization improve facial expression, hand detail, and motion before distillation.
- **Keeping motion continuous.** After Diffusion Forcing adaptation, Rolling Forcing distillation teaches the 5B model to refine neighboring video chunks together using its own generated history. Decoding and encoding overlap with generation of the next chunk.
- **Following instructions across chunks.** Instruction-aware future positional anchoring (IFPA) places the reference image at the end of the intended action in the model’s timeline. This lets a gesture unfold across several chunks without pulling the avatar back to its initial pose at each boundary.

## Evaluation

Both models achieved the highest reported **Overall** score within their respective comparison groups on EMTD and HDTF, two speech-to-video benchmarks. DofiAvatar-5B also led the streaming group on text-image-to-video (TI2V) generation.

| Model | EMTD ↑ | HDTF ↑ | TI2V ↑ |
| :--- | ---: | ---: | ---: |
| DofiAvatar-5B · Streaming | 5.452 | 4.714 | 0.6800 |
| DofiAvatar-14B · Offline | 5.688 | 4.843 | 0.7267 |

The Overall scores on EMTD and HDTF combine metrics for visual quality, identity preservation, and lip synchronization. TI2V measures whether the avatar performs the requested actions in order and moves naturally. In the 5B ablation, IFPA raised the TI2V score from **0.5500 to 0.6800**.

*Source: DofiAvatar technical report, Tables 4, 5, 7, and 8(c).*

## Citation

```bibtex
@misc{dofiavatar2026,
  title  = {{DofiAvatar}: Towards Cost-Efficient and Deployable Real-Time Avatar Generation},
  author = {{AI Interaction Group, Douyin, ByteDance}},
  year   = {2026},
  note   = {Technical report}
}
```
