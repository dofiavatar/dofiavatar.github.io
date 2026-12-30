<h1 align="center"><img src="assets/mark.svg" width="32" alt=""> DofiAvatar</h1>

<p align="center">
  <strong>Towards Cost-Efficient and Deployable Real-Time Avatar Generation</strong><br>
  AI Interaction Group, Douyin, ByteDance
</p>

<p align="center">
  <a href="https://dofiavatar.github.io/"><strong>Project page ↗</strong></a> &nbsp;·&nbsp;
  <a href="#demos">Demos</a> &nbsp;·&nbsp;
  <a href="#benchmarks">Benchmarks</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#motion-control">Motion control</a> &nbsp;·&nbsp;
  <a href="#citation">Citation</a>
</p>

DofiAvatar animates a single reference image in real time. As a person speaks or sings, the model synchronizes lip movements, expressions and gestures with the audio. You can change the action with a text prompt while the stream continues.

**DofiAvatar-5B** streams 480p video at **24 FPS on a single Ascend 910B4**. We estimate the compute cost at **&#36;0.005 per minute** of generated video, or **&#36;0.30 per hour**. The four streaming baselines in our single-accelerator tests cost **6–34× as much**. DofiAvatar-5B also led the streaming group on seven of eight evaluation sets.

![Estimated cost versus EMTD Overall for ten configurations. DofiAvatar-5B leads the streaming group at 5.452 and USD 0.005 per minute. DofiAvatar-14B leads the offline group at 5.688 and USD 0.35 per minute.](assets/figures/cost-quality.svg)

<p align="center"><em>DofiAvatar-5B (streaming) and DofiAvatar-14B (offline) each achieved the highest EMTD Overall score<br>and the lowest estimated cost in their comparison group. Data from Tables 3 and 4.</em></p>

## Demos

<p align="center">
  <a href="https://dofiavatar.github.io/assets/reels/review-R23-T12.mp4"><img width="31%" src="assets/reels/review-R23-T12.jpg" alt="Talking — a speaker addressing the camera"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-R23-C09.mp4"><img width="10%" src="assets/reels/review-R23-C09.jpg" alt="Virtual character — a silver-haired speaker"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-S04.mp4"><img width="32.4%" src="assets/reels/review-S04.jpg" alt="Singing — a vocalist by a window"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-R23-A03.mp4"><img width="10%" src="assets/reels/review-R23-A03.jpg" alt="Virtual animal — a blue-eyed cat"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-D14-I25.mp4"><img width="12.2%" src="assets/reels/review-D14-I25.jpg" alt="Text-guided motion — a woman holding a rose"></a>
</p>

<p align="center"><a href="https://dofiavatar.github.io/#examples"><strong>Explore all 25 demos with reference images ↗</strong></a></p>

<details>
<summary><strong>Direct video links</strong> · Five clips per category</summary>

| Category | Examples |
| :--- | :--- |
| [Talking](https://dofiavatar.github.io/#talking) | [01 (10s)](https://dofiavatar.github.io/assets/reels/review-R23-T12.mp4) · [02 (54s)](https://dofiavatar.github.io/assets/reels/review-R23-T06.mp4) · [03 (44s)](https://dofiavatar.github.io/assets/reels/review-R23-T04.mp4) · [04 (7s)](https://dofiavatar.github.io/assets/reels/review-R23-T09.mp4) · [05 (21s)](https://dofiavatar.github.io/assets/reels/review-R23-T13.mp4) |
| [Singing](https://dofiavatar.github.io/#singing) | [01 (10s)](https://dofiavatar.github.io/assets/reels/review-S04.mp4) · [02 (14s)](https://dofiavatar.github.io/assets/reels/review-S05.mp4) · [03 (10s)](https://dofiavatar.github.io/assets/reels/review-S07.mp4) · [04 (12s)](https://dofiavatar.github.io/assets/reels/review-S08.mp4) · [05 (12s)](https://dofiavatar.github.io/assets/reels/review-S11.mp4) |
| [Virtual characters](https://dofiavatar.github.io/#virtual-ip) | [01 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-C19.mp4) · [02 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-C01.mp4) · [03 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-C02.mp4) · [04 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-C09.mp4) · [05 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-C16.mp4) |
| [Virtual animals](https://dofiavatar.github.io/#virtual-animals) | [01 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-A14.mp4) · [02 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-A04.mp4) · [03 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-A03.mp4) · [04 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-A16.mp4) · [05 (5s)](https://dofiavatar.github.io/assets/reels/review-R23-A17.mp4) |
| [Text-guided motion](https://dofiavatar.github.io/#ti2v) | [Rose](https://dofiavatar.github.io/assets/reels/review-D14-I25.mp4) · [Basket](https://dofiavatar.github.io/assets/reels/review-I48.mp4) · [Heart](https://dofiavatar.github.io/assets/reels/review-V2-G07.mp4) · [Shush](https://dofiavatar.github.io/assets/reels/review-G41.mp4) · [V sign](https://dofiavatar.github.io/assets/reels/review-G09.mp4) |

Select a category to compare each performance with its reference image, or open an individual clip. The [text-guided examples](https://dofiavatar.github.io/#ti2v) also include the motion prompts.

</details>

## Benchmarks

At 24 FPS, one minute of speech requires **1,440 frames**. DofiAvatar-5B needs about **51 seconds of inference** to generate them. It was the only model in our single-accelerator tests to keep up with playback.

| Model | Chip | Output · FPS | RTF ↓ | USD/min ↓ | EMTD ↑ | HDTF ↑ |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **DofiAvatar-5B** | 910B4 | 832 × 480 · 24 | **0.85** | **$0.005** | **5.452** | **4.714** |
| LiveTalk | H20 | 832 × 480 · 16 | 3.02 | $0.030 | 3.460 | 3.598 |
| FlowAct-r1 | 910B4 | 864 × 480 · 25 | ≈8.00 | $0.040 | 5.025 | 4.603 |
| Live Avatar | H20 | 720 × 400 · 16 | 8.67 | $0.090 | 4.501 | 3.968 |
| SoulX | H20 | 720 × 416 · 25 | 17.00 | $0.170 | 3.926 | 3.357 |

*One accelerator per model. Real-time factor (RTF) is inference time divided by video duration. We estimate costs using equivalent H20 rental rates. EMTD and HDTF columns show Overall scores for speech-to-video generation (Tables 3–5).*

**Comparison with FlowAct-r1.** On the same Ascend 910B4, DofiAvatar-5B scored higher on both public benchmarks at **one-eighth of the estimated cost**. In a blind study, five raters independently evaluated each of 46 video pairs. They preferred DofiAvatar-5B over FlowAct-r1 by a margin of **32.8 percentage points** (Figure 7).

<details>
<summary><strong>All eight evaluation sets</strong> · DofiAvatar-5B leads the streaming group on seven</summary>

The two public benchmarks above cover expressive speech and talking heads. Five in-house sets test longer speech, singing and different subjects. The final test measures text-image-to-video (TI2V) generation.

| Evaluation set | DofiAvatar-5B | Best other streaming result |
| :--- | ---: | :--- |
| EMTD | **5.452** | 5.025 · FlowAct-r1 |
| HDTF | **4.714** | 4.603 · FlowAct-r1 |
| Short speech | **4.125** | 4.003 · SoulX |
| Long speech (~4 min) | **4.287** | 4.230 · SoulX |
| Singing | **4.261** | 3.826 · Live Avatar |
| Virtual humans | **3.393** | 3.283 · LiveTalk |
| Virtual animals | 2.708 | **2.828** · Live Avatar |
| Text-guided motion | **0.6800** | 0.4067 · SoulX |

Each row compares available Overall scores for that task. Coverage varies by model. Higher is better (Tables 4–7).

</details>

<details>
<summary><strong>Offline generation at 720p</strong> · Four steps, 24 FPS, &#36;0.35 per minute</summary>

DofiAvatar-14B renders 720p video in four denoising steps. Compared with LongCat-Video-Avatar-1.5 at 480p, it takes longer to render a minute of video but costs **30% less** and scores higher on both EMTD and HDTF.

| Model | Output · FPS | RTF ↓ | USD/min ↓ | EMTD ↑ | HDTF ↑ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **DofiAvatar-14B** | 1280 × 720 · 24 | 8.80 | **$0.35** | **5.688** | **4.843** |
| LongCat-Video-Avatar-1.5 | 832 × 480 · 25 | 6.25 | $0.50 | 5.231 | 4.418 |
| KlingAvatar | 1280 × 720 · 30 | 16.06 | $1.00 | 5.343 | 4.729 |
| HeyGen | 1920 × 1080 · 25 | **3.35** | $3.00 | 5.556 | 4.668 |
| OmniHuman 1.5 | 1248 × 704 · 25 | 41.07 | $8.00 | 4.771 | 4.413 |

DofiAvatar-14B ran on eight Ascend 910B4 accelerators and LongCat on eight H20s. The report uses published service prices for the other three systems. These estimates reflect the tested configurations (Tables 3–5).

</details>

## Architecture

We train both models on approximately **8,000 hours of video** using the Wan 2.2 speech-to-video architecture. A diffusion transformer attends to the reference image and recent frames together. Frame-aligned audio features guide lip movements, while text specifies the action.

![Training and inference architecture from Figure 4. The model learns from video, audio and text, then undergoes hand-focused preference optimization and streaming distillation. A rolling window reuses cached history during inference.](assets/figures/architecture.png)

**Fine detail.** During fine-tuning, we give extra weight to hands, lips and faces. For direct preference optimization (DPO), we pair real footage with synthetic clips generated from the same inputs and weight the loss toward the hands. DPO raised the 5B model’s hand quality score from **0.853 to 0.914** (Table 8a).

**Streaming distillation.** The 14B offline model denoises a complete segment in four steps. The 5B model emits frames as audio arrives. Diffusion Forcing teaches it to handle video chunks at different noise levels. Rolling Forcing then trains it on its own generated history. Jointly refining adjacent chunks reduces visible jumps at their boundaries (Figure 9).

**Incremental decoding.** We encode the reference image once, cache attention keys and values for past frames, and carry the decoder’s state from one chunk to the next. Reusing that state reduced service-side RTF by **57.6%** compared with decoding the full history at every step (§5.2).

<details>
<summary><strong>High-resolution streaming pipeline</strong> · 1280 × 704 at 24 FPS on four Ascend 910B4s</summary>

![Figure 5. Four Ascend NPUs split transformer computation across the video sequence. Decoding and H.264 encoding run while the next window advances.](assets/figures/inference.png)

For higher resolutions, we divide the video tokens across four accelerators. While the transformer predicts the next chunk, TinyVAE decodes completed frames and the CPU encodes them as H.264. This configuration reaches **0.98 RTF** at an estimated **$0.020 per generated minute** (Table 3).

</details>

## Motion control

A gesture can span several video chunks. In the top row below, the avatar starts reaching for the hat but returns to her starting pose before touching it. Each new chunk pulls her back toward the reference pose.

**Instruction-aware Future Positional Anchoring (IFPA)** fixes the reference image’s temporal position at the end of the requested action. As the generation window moves forward, the anchor stays in place. In the bottom row, the avatar completes the reach and strokes the brim.

![Figure 10. Without IFPA the hand returns to rest. With IFPA the woman reaches toward the hat and strokes its brim.](assets/figures/instruction.png)

On the 5B model, IFPA raised the action matching score from **0.37 to 0.53** and the overall text-image-to-video score from **0.55 to 0.68** (Table 8c).

## Citation

```bibtex
@misc{dofiavatar2026,
  title  = {{DofiAvatar}: Towards Cost-Efficient and Deployable Real-Time Avatar Generation},
  author = {{AI Interaction Group, Douyin, ByteDance}},
  year   = {2026},
  note   = {Technical report}
}
```
