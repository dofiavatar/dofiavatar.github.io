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
  <a href="#citation">Citation</a>
</p>

DofiAvatar animates a single image using speech, singing, or text prompts.

- **Streaming · 5B** — 480p at 24 FPS on one Ascend 910B4 for an estimated **$0.005/min**. The four single-accelerator baselines cost **6–34× as much**.
- **Offline · 14B** — 720p at 24 FPS in four steps for an estimated **$0.35/min**. The offline baselines cost **1.4–23× as much**.

![Estimated cost versus EMTD Overall for ten configurations. DofiAvatar-5B leads the streaming group at 5.452 and USD 0.005 per minute. DofiAvatar-14B leads the offline group at 5.688 and USD 0.35 per minute.](assets/figures/cost-quality.svg)

## Demos

<p align="center">
  <a href="https://dofiavatar.github.io/assets/reels/review-R23-T12.mp4"><img width="31%" src="assets/reels/review-R23-T12.jpg" alt="Talking — a speaker addressing the camera"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-R23-C09.mp4"><img width="10%" src="assets/reels/review-R23-C09.jpg" alt="Virtual character — a silver-haired speaker"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-S04.mp4"><img width="32.4%" src="assets/reels/review-S04.jpg" alt="Singing — a vocalist by a window"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-R23-A03.mp4"><img width="10%" src="assets/reels/review-R23-A03.jpg" alt="Virtual animal — a blue-eyed cat"></a>
  <a href="https://dofiavatar.github.io/assets/reels/review-D14-I25.mp4"><img width="12.2%" src="assets/reels/review-D14-I25.jpg" alt="Text-guided motion — a woman holding a rose"></a>
</p>

<p align="center"><a href="https://dofiavatar.github.io/#examples"><strong>Explore all 25 demos with reference images ↗</strong></a></p>

## Benchmarks

### 1. Inference efficiency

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

*RTF = inference time / video duration. Values below 1 indicate real-time throughput. Estimates use service prices or equivalent H20 rental rates (Table 3).*

### 2. Generation quality

DofiAvatar ranks first on **7 of 8 datasets** in the streaming group and **5 of 8** in the offline group.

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

## Architecture

Both models use a multimodal diffusion transformer. Rolling Forcing trains the 5B model to refine adjacent video chunks together. The 14B model denoises each full segment in four steps.

![Training and inference architecture from Figure 4. The model learns from video, audio and text, then undergoes hand-focused preference optimization and streaming distillation. A rolling window reuses cached history during inference.](assets/figures/architecture.png)

## Citation

```bibtex
@misc{dofiavatar2026,
  title  = {{DofiAvatar}: Towards Cost-Efficient and Deployable Real-Time Avatar Generation},
  author = {{AI Interaction Group, Douyin, ByteDance}},
  year   = {2026},
  note   = {Technical report}
}
```
