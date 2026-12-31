<h1 align="center"><img src="assets/mark.svg" width="32" alt=""> DofiAvatar</h1>

<p align="center">
  <a href="https://arxiv.org/pdf/2612.47762"><strong>Towards Cost-Efficient and Deployable Real-Time Avatar Generation</strong></a><br>
  AI Interaction Group, Douyin, ByteDance
</p>

<p align="center">
  <a href="https://arxiv.org/pdf/2612.47762"><strong>Paper (PDF) ↗</strong> &nbsp;arXiv:2612.47762</a> &nbsp;·&nbsp;
  <a href="https://dofiavatar.github.io/"><strong>Project page ↗</strong></a>
</p>

<p align="center">
  <a href="#demos">Demos</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#benchmarks">Benchmarks</a> &nbsp;·&nbsp;
  <a href="#citation">Citation</a>
</p>

We present **DofiAvatar**, which animates a single reference image using audio and text. Speech or singing drives lip movements and facial expressions, while text prompts direct gestures. By combining few-step distillation with incremental decoding, we bring real-time avatar generation to **a single accelerator**.

- **DofiAvatar-5B · Streaming** generates 480p video at 24 FPS on a single Ascend 910B4 for an estimated **$0.005 per minute**.
- **DofiAvatar-14B · Offline** renders 720p video at 24 FPS in four denoising steps for an estimated **$0.35 per minute**.

![Estimated cost versus EMTD Overall for ten configurations. DofiAvatar-5B leads the streaming group at 5.452 and USD 0.005 per minute. DofiAvatar-14B leads the offline group at 5.688 and USD 0.35 per minute.](assets/figures/cost-quality.svg)

## Demos

Each clip pairs the reference image with the generated video. The first four show audio-driven animation of people, a virtual character, and a cat. In the final clip, a text prompt directs the woman to bring a rose toward the camera.

https://github.com/user-attachments/assets/a23de600-3cc9-47c7-8686-91634e266a0c

<p align="center"><a href="https://dofiavatar.github.io/#examples"><strong>Explore all 25 demos with reference images ↗</strong></a></p>

## Architecture

Both models build on a multimodal diffusion transformer that combines the reference image, recent frames, audio, and text. Before distillation, we give extra weight to faces, lips, and hands during fine-tuning and use preference optimization to improve hand detail.

![Training and inference architecture from Figure 4. The model learns from video, audio and text, then undergoes hand-focused preference optimization and streaming distillation. A rolling window reuses cached history during inference.](assets/figures/architecture.png)

**Streaming.** Rolling Forcing trains the 5B model to refine neighboring video chunks together using its own generated history. This helps motion flow across chunk boundaries. As audio arrives, the model reuses cached attention states and decodes only new frames.

![Figure 5. Four Ascend NPUs split the video sequence for parallel transformer inference. The timeline shows decoding, transfer, and H.264 encoding overlapping with subsequent predictions.](assets/figures/inference.png)

*Figure 5. Parallel streaming inference.* To stream **1280 × 704 video at 24 FPS**, DofiAvatar-5B distributes video tokens across four Ascend 910B4 NPUs. While the transformer predicts the next chunk, TinyVAE decodes earlier chunks and the CPU encodes the frames as H.264.

**Offline.** With distribution matching distillation, the 14B model denoises a complete segment in four steps. To preserve motion across longer sequences, we carry the final latent frames of each segment into the next.

## Benchmarks

### 1. Inference efficiency

**DofiAvatar-5B** was the only model in our single-accelerator tests to keep up with playback (**RTF 0.85**). The four streaming baselines cost **6–34× as much** per generated minute. For offline video, the four baselines cost **1.4–23× as much** as **DofiAvatar-14B**.

<table>
  <thead><tr><th align="left">Model</th><th align="right">Params</th><th align="right">Resolution</th><th align="right">FPS</th><th align="right">Hardware</th><th align="right">RTF ↓</th><th align="right">USD/min ↓</th></tr></thead>
  <tbody>
    <tr><th colspan="7" align="left">Streaming</th></tr>
    <tr><td><strong>DofiAvatar-5B</strong></td><td align="right">5B</td><td align="right">832 × 480</td><td align="right">24</td><td align="right">1 × 910B4</td><td align="right"><strong>0.85</strong></td><td align="right"><strong>$0.005</strong></td></tr>
    <tr><td><strong>DofiAvatar-5B</strong></td><td align="right">5B</td><td align="right">1280 × 704</td><td align="right">24</td><td align="right">4 × 910B4</td><td align="right">0.98</td><td align="right">$0.020</td></tr>
    <tr><td>LiveTalk</td><td align="right">1.3B</td><td align="right">832 × 480</td><td align="right">16</td><td align="right">1 × H20</td><td align="right">3.02</td><td align="right">$0.030</td></tr>
    <tr><td>FlowAct-r1</td><td align="right">30B</td><td align="right">864 × 480</td><td align="right">25</td><td align="right">1 × 910B4</td><td align="right">≈8.00</td><td align="right">$0.040</td></tr>
    <tr><td>Live Avatar</td><td align="right">14B</td><td align="right">720 × 400</td><td align="right">16</td><td align="right">1 × H20</td><td align="right">8.67</td><td align="right">$0.090</td></tr>
    <tr><td>SoulX</td><td align="right">14B</td><td align="right">720 × 416</td><td align="right">25</td><td align="right">1 × H20</td><td align="right">17.00</td><td align="right">$0.170</td></tr>
    <tr><th colspan="7" align="left">Offline</th></tr>
    <tr><td><strong>DofiAvatar-14B</strong></td><td align="right">14B</td><td align="right">1280 × 720</td><td align="right">24</td><td align="right">8 × 910B4</td><td align="right">8.80</td><td align="right"><strong>$0.35</strong></td></tr>
    <tr><td>LongCat-Video-Avatar-1.5</td><td align="right">14B</td><td align="right">832 × 480</td><td align="right">25</td><td align="right">8 × H20</td><td align="right">6.25</td><td align="right">$0.50</td></tr>
    <tr><td>KlingAvatar</td><td align="right">—</td><td align="right">1280 × 720</td><td align="right">30</td><td align="right">—</td><td align="right">16.06</td><td align="right">$1.00</td></tr>
    <tr><td>HeyGen</td><td align="right">—</td><td align="right">1920 × 1080</td><td align="right">25</td><td align="right">—</td><td align="right"><strong>3.35</strong></td><td align="right">$3.00</td></tr>
    <tr><td>OmniHuman 1.5</td><td align="right">—</td><td align="right">1248 × 704</td><td align="right">25</td><td align="right">—</td><td align="right">41.07</td><td align="right">$8.00</td></tr>
  </tbody>
</table>

*RTF = inference time / video duration. Cost estimates use published service prices or equivalent H20 rental rates (Table 3).*

### 2. Generation quality

Both models achieved the **highest Overall scores on EMTD and HDTF** in their respective groups. DofiAvatar-5B led the streaming group on **7 of 8 datasets**, and DofiAvatar-14B led the offline group on **5 of 8**.

<table>
  <thead><tr><th align="left">Model</th><th align="right">EMTD</th><th align="right">HDTF</th><th align="right">Talking<br>Short</th><th align="right">Talking<br>Long</th><th align="right">Singing</th><th align="right">Virtual<br>Human</th><th align="right">Virtual<br>Animal</th><th align="right">TI2V</th></tr></thead>
  <tbody>
    <tr><th colspan="9" align="left">Streaming</th></tr>
    <tr><td><strong>DofiAvatar-5B</strong></td><td align="right"><strong>5.452</strong></td><td align="right"><strong>4.714</strong></td><td align="right"><strong>4.125</strong></td><td align="right"><strong>4.287</strong></td><td align="right"><strong>4.261</strong></td><td align="right"><strong>3.393</strong></td><td align="right">2.708</td><td align="right"><strong>0.6800</strong></td></tr>
    <tr><td>LiveTalk</td><td align="right">3.460</td><td align="right">3.598</td><td align="right">2.782</td><td align="right">2.489</td><td align="right">3.377</td><td align="right">3.283</td><td align="right">2.811</td><td align="right">0.2667</td></tr>
    <tr><td>FlowAct-r1</td><td align="right">5.025</td><td align="right">4.603</td><td align="right">3.833</td><td align="right">4.112</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td></tr>
    <tr><td>Live Avatar</td><td align="right">4.501</td><td align="right">3.968</td><td align="right">3.595</td><td align="right">3.724</td><td align="right">3.826</td><td align="right">3.236</td><td align="right"><strong>2.828</strong></td><td align="right">0.3933</td></tr>
    <tr><td>SoulX</td><td align="right">3.926</td><td align="right">3.357</td><td align="right">4.003</td><td align="right">4.230</td><td align="right">3.306</td><td align="right">3.095</td><td align="right">2.473</td><td align="right">0.4067</td></tr>
    <tr><th colspan="9" align="left">Offline</th></tr>
    <tr><td><strong>DofiAvatar-14B</strong></td><td align="right"><strong>5.688</strong></td><td align="right"><strong>4.843</strong></td><td align="right">4.195</td><td align="right">4.444</td><td align="right"><strong>4.450</strong></td><td align="right"><strong>3.626</strong></td><td align="right"><strong>3.236</strong></td><td align="right">0.7267</td></tr>
    <tr><td>LongCat-Video-Avatar-1.5</td><td align="right">5.231</td><td align="right">4.418</td><td align="right">3.949</td><td align="right">3.694</td><td align="right">4.173</td><td align="right">3.096</td><td align="right">2.505</td><td align="right">0.5433</td></tr>
    <tr><td>KlingAvatar</td><td align="right">5.343</td><td align="right">4.729</td><td align="right">3.814</td><td align="right">4.268</td><td align="right">4.070</td><td align="right">3.360</td><td align="right">2.766</td><td align="right">—</td></tr>
    <tr><td>HeyGen</td><td align="right">5.556</td><td align="right">4.668</td><td align="right"><strong>4.196</strong></td><td align="right"><strong>4.615</strong></td><td align="right">4.213</td><td align="right">3.524</td><td align="right">—</td><td align="right">—</td></tr>
    <tr><td>OmniHuman 1.5<sup>†</sup></td><td align="right">4.771</td><td align="right">4.413</td><td align="right">3.836</td><td align="right">3.830</td><td align="right">4.072</td><td align="right">3.373</td><td align="right">2.620</td><td align="right"><strong>0.7400</strong></td></tr>
  </tbody>
</table>

*Overall scores ↑ (Tables 4–7). Bold = best in group. — = unavailable. † First 15 seconds of audio on the five in-house datasets.*

## Citation

```bibtex
@misc{dofiavatar2026,
  title         = {{DofiAvatar}: Towards Cost-Efficient and Deployable Real-Time Avatar Generation},
  author        = {Xulu Zhang and Yuanhang Li and Taiheng Zhang and
                   Shujie Luo and Huaxin Zhang and Yizhen Shao and
                   Min Chen and Longtao Wang and Junze Yu and
                   Han Zhang},
  year          = {2026},
  eprint        = {2612.47762},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/pdf/2612.47762}
}
```
