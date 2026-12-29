/* Precision Technical SVG Diagrams & Interactive Physics Explorers */
const DIAGRAMS = {
  render(id, containerId) {
    switch (id) {
      case "pressure_scale": return this.pressureScale(containerId);
      case "pv_ts_areas":
      case "diagram_pv_ts": return this.pvTsAreas(containerId);
      case "carnot_cycle": return this.carnotCycle(containerId);
      case "polytropic_explorer": return this.polytropicExplorer(containerId);
      case "water_ts_dome":
      case "diagram_water_ts": return this.waterTsDome(containerId);
      case "nozzle_diffuser": return this.nozzleDiffuser(containerId);
      case "compressor_pv": return this.compressorPv(containerId);
      case "ice_mixed_cycle":
      case "diagram_ice_mixed": return this.iceMixedCycle(containerId);
      case "rankine_cycle":
      case "diagram_rankine": return this.rankineCycle(containerId);
      case "refrigeration_cycle":
      case "diagram_refrig_ts": return this.refrigerationCycle(containerId);
      case "heat_exchanger_flow": return this.heatExchangerFlow(containerId);
      default: return "";
    }
  },

  pressureScale(uid) {
    return `
    <div class="diagram-card" data-diagram="pressure_scale" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">交互图解：绝对压力 p、表压力 p<sub>g</sub> 与真空度 p<sub>v</sub> 的换算关系</span>
        <span class="tag tag-thermo">大气压力 p<sub>b</sub> = 0.100 MPa</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 640 190" width="640" height="190" aria-label="压力关系示意图">
          <line x1="60" y1="155" x2="590" y2="155" stroke="var(--svg-stroke)" stroke-width="1.5"/>
          <text x="65" y="173" fill="var(--svg-muted)" font-size="11.5" font-family="var(--font-mono)">绝对零压线 p = 0 MPa</text>
          <line x1="60" y1="90" x2="590" y2="90" stroke="var(--svg-accent-2)" stroke-width="1.5" stroke-dasharray="6,4"/>
          <text x="415" y="83" fill="var(--svg-accent-2)" font-size="11.5" font-family="var(--font-mono)">当地大气压线 p_b = 0.100 MPa</text>
          <rect id="${uid}-absbar" x="150" y="55" width="76" height="100" fill="var(--svg-fill-2)" stroke="var(--svg-accent-2)" stroke-width="1.5" rx="3"/>
          <text id="${uid}-abstxt" x="188" y="110" text-anchor="middle" fill="var(--svg-accent-2)" font-size="12" font-weight="700" font-family="var(--font-mono)">p=0.150</text>
          <line id="${uid}-plevel" x1="120" y1="55" x2="400" y2="55" stroke="var(--svg-accent-1)" stroke-width="2"/>
          <rect id="${uid}-diffbar" x="275" y="55" width="84" height="35" fill="var(--svg-fill-1)" stroke="var(--svg-accent-1)" stroke-width="1.5" rx="3"/>
          <text id="${uid}-difftxt" x="317" y="77" text-anchor="middle" fill="var(--svg-accent-1)" font-size="11.5" font-weight="700" font-family="var(--font-mono)">p_g=0.050</text>
          <text id="${uid}-status" x="415" y="42" fill="var(--svg-accent-1)" font-size="12.5" font-weight="700">正压状态：p = p_b + p_g</text>
        </svg>
      </div>
      <div class="diagram-controls">
        <div class="diagram-slider-group">
          <label for="${uid}-slider">拖动设定容器绝对压力 p：</label>
          <input id="${uid}-slider" type="range" min="0.020" max="0.180" step="0.004" value="0.150" oninput="DIAGRAMS.updatePressure('${uid}', this.value)">
          <span id="${uid}-val" style="font-family:var(--font-mono);font-weight:700;">0.150 MPa</span>
        </div>
        <button class="btn btn-sm" type="button" onclick="DIAGRAMS.setPressure('${uid}', 0.104)">例：第 18 题 (0.104)</button>
        <button class="btn btn-sm" type="button" onclick="DIAGRAMS.setPressure('${uid}', 0.096)">例：第 52 题 (0.096)</button>
      </div>
    </div>`;
  },

  setPressure(uid, v) {
    const sl = document.getElementById(`${uid}-slider`);
    if (sl) { sl.value = v; this.updatePressure(uid, v); }
  },

  updatePressure(uid, valStr) {
    const p = parseFloat(valStr);
    const pb = 0.100;
    const yZero = 155, yAtm = 90; // 0.100 MPa -> 65 px
    const yP = yZero - (p / 0.100) * 65;
    const absBar = document.getElementById(`${uid}-absbar`);
    const absTxt = document.getElementById(`${uid}-abstxt`);
    const pLine = document.getElementById(`${uid}-plevel`);
    const diffBar = document.getElementById(`${uid}-diffbar`);
    const diffTxt = document.getElementById(`${uid}-difftxt`);
    const status = document.getElementById(`${uid}-status`);
    const valLbl = document.getElementById(`${uid}-val`);
    if (!absBar) return;

    valLbl.textContent = `${p.toFixed(3)} MPa`;
    absBar.setAttribute("y", yP.toFixed(1));
    absBar.setAttribute("height", Math.max(4, yZero - yP).toFixed(1));
    absTxt.setAttribute("y", ((yP + yZero) / 2 + 4).toFixed(1));
    absTxt.textContent = `p=${p.toFixed(3)}`;
    pLine.setAttribute("y1", yP.toFixed(1));
    pLine.setAttribute("y2", yP.toFixed(1));

    const diff = p - pb;
    if (diff >= 0) {
      const h = Math.max(2, yAtm - yP);
      diffBar.setAttribute("y", yP.toFixed(1));
      diffBar.setAttribute("height", h.toFixed(1));
      const txtY = h < 20 ? (yP - 7) : ((yP + yAtm) / 2 + 4);
      diffTxt.setAttribute("y", txtY.toFixed(1));
      diffTxt.textContent = `p_g=${diff.toFixed(3)}`;
      status.textContent = `高于大气压：表压力 p_g = ${diff.toFixed(3)} MPa`;
    } else {
      const pv = -diff;
      const h = Math.max(2, yP - yAtm);
      diffBar.setAttribute("y", yAtm.toFixed(1));
      diffBar.setAttribute("height", h.toFixed(1));
      const txtY = h < 20 ? (yP + 14) : ((yP + yAtm) / 2 + 4);
      diffTxt.setAttribute("y", txtY.toFixed(1));
      diffTxt.textContent = `p_v=${pv.toFixed(3)}`;
      status.textContent = `低于大气压：真空度 p_v = ${pv.toFixed(3)} MPa`;
    }
  },

  pvTsAreas(uid) {
    return `
    <div class="diagram-card" data-diagram="pv_ts" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">技术图解：可逆过程在 p-v 图（功量）与 T-s 图（热量）中的面积意义</span>
        <span class="tag tag-neutral">对应第 87 题</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 680 235" width="680" height="235" aria-label="p-v图与T-s图功和热量示意">
          <!-- Left: p-v diagram -->
          <g transform="translate(10, 10)">
            <text x="150" y="16" text-anchor="middle" fill="var(--svg-stroke)" font-size="13" font-weight="700">p-v 图：体积功 w 与技术功 w_t</text>
            <!-- Axes -->
            <line x1="48" y1="190" x2="290" y2="190" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="48" y1="190" x2="48" y2="30" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <polygon points="290,190 282,186 282,194" fill="var(--svg-stroke)"/>
            <polygon points="48,30 44,38 52,38" fill="var(--svg-stroke)"/>
            <text x="295" y="194" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">v</text>
            <text x="36" y="34" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">p</text>
            <!-- Shaded w (area under curve to v axis) -->
            <path id="${uid}-w-area" d="M 105,68 Q 165,126 245,146 L 245,190 L 105,190 Z" fill="var(--svg-fill-1)" stroke="none"/>
            <!-- Shaded wt (area left of curve to p axis) -->
            <path id="${uid}-wt-area" d="M 48,68 L 105,68 Q 165,126 245,146 L 48,146 Z" fill="var(--svg-fill-2)" stroke="none"/>
            <!-- Dashed projection lines -->
            <line x1="105" y1="68" x2="105" y2="190" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="245" y1="146" x2="245" y2="190" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="48" y1="68" x2="105" y2="68" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="48" y1="146" x2="245" y2="146" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <!-- Process curve 1->2 -->
            <path d="M 105,68 Q 165,126 245,146" fill="none" stroke="var(--svg-stroke)" stroke-width="2.4"/>
            <circle cx="105" cy="68" r="4" fill="var(--svg-stroke)"/>
            <circle cx="245" cy="146" r="4" fill="var(--svg-stroke)"/>
            <text x="112" y="63" fill="var(--svg-stroke)" font-size="12" font-weight="700">1</text>
            <text x="252" y="143" fill="var(--svg-stroke)" font-size="12" font-weight="700">2</text>
            <text x="176" y="172" text-anchor="middle" fill="var(--svg-accent-1)" font-size="12" font-weight="700">w = ∫ p dv</text>
            <text x="76" y="106" text-anchor="middle" fill="var(--svg-accent-2)" font-size="11.5" font-weight="700">w_t</text>
            <text x="76" y="121" text-anchor="middle" fill="var(--svg-accent-2)" font-size="10">-∫vdp</text>
            <text x="105" y="206" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="var(--font-mono)">v₁</text>
            <text x="245" y="206" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="var(--font-mono)">v₂</text>
            <text x="34" y="72" text-anchor="end" fill="var(--svg-muted)" font-size="11" font-family="var(--font-mono)">p₁</text>
            <text x="34" y="150" text-anchor="end" fill="var(--svg-muted)" font-size="11" font-family="var(--font-mono)">p₂</text>
          </g>
          <!-- Right: T-s diagram -->
          <g transform="translate(360, 10)">
            <text x="150" y="16" text-anchor="middle" fill="var(--svg-stroke)" font-size="13" font-weight="700">T-s 图：可逆过程交换的热量 q</text>
            <line x1="48" y1="190" x2="290" y2="190" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="48" y1="190" x2="48" y2="30" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <polygon points="290,190 282,186 282,194" fill="var(--svg-stroke)"/>
            <polygon points="48,30 44,38 52,38" fill="var(--svg-stroke)"/>
            <text x="295" y="194" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">s</text>
            <text x="36" y="34" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">T</text>
            <path d="M 96,125 Q 170,74 246,66 L 246,190 L 96,190 Z" fill="var(--svg-fill-3)" stroke="none"/>
            <line x1="96" y1="125" x2="96" y2="190" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="246" y1="66" x2="246" y2="190" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <path d="M 96,125 Q 170,74 246,66" fill="none" stroke="var(--svg-stroke)" stroke-width="2.4"/>
            <circle cx="96" cy="125" r="4" fill="var(--svg-stroke)"/>
            <circle cx="246" cy="66" r="4" fill="var(--svg-stroke)"/>
            <text x="84" y="122" fill="var(--svg-stroke)" font-size="12" font-weight="700">1</text>
            <text x="253" y="64" fill="var(--svg-stroke)" font-size="12" font-weight="700">2</text>
            <text x="172" y="148" text-anchor="middle" fill="var(--svg-accent-3)" font-size="12.5" font-weight="700">q = ∫ T ds &gt; 0 (吸热)</text>
            <text x="96" y="206" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="var(--font-mono)">s₁</text>
            <text x="246" y="206" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="var(--font-mono)">s₂</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  carnotCycle(uid) {
    return `
    <div class="diagram-card" data-diagram="carnot" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">交互演示：卡诺循环 T-s 矩形与热效率 / 逆卡诺制冷系数实时计算</span>
        <span class="tag tag-thermo">η<sub>c</sub> = 1 - T<sub>2</sub>/T<sub>1</sub></span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 640 210" width="640" height="210" aria-label="卡诺循环T-s图">
          <line x1="64" y1="180" x2="380" y2="180" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <line x1="64" y1="180" x2="64" y2="20" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <polygon points="380,180 372,176 372,184" fill="var(--svg-stroke)"/>
          <polygon points="64,20 60,28 68,28" fill="var(--svg-stroke)"/>
          <text x="386" y="184" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">s</text>
          <text x="48" y="26" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">T</text>
          <!-- q2 area below T2 -->
          <rect id="${uid}-q2" x="130" y="132" width="170" height="48" fill="var(--svg-fill-2)" stroke="none"/>
          <!-- wnet area inside Carnot rectangle -->
          <rect id="${uid}-wnet" x="130" y="60" width="170" height="72" fill="var(--svg-fill-1)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
          <line id="${uid}-t1line" x1="64" y1="60" x2="130" y2="60" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
          <line id="${uid}-t2line" x1="64" y1="132" x2="130" y2="132" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
          <text id="${uid}-t1lbl" x="58" y="64" text-anchor="end" fill="var(--svg-accent-1)" font-size="11.5" font-family="var(--font-mono)">600K</text>
          <text id="${uid}-t2lbl" x="58" y="136" text-anchor="end" fill="var(--svg-accent-2)" font-size="11.5" font-family="var(--font-mono)">300K</text>
          <text id="${uid}-wnet-lbl" x="215" y="100" text-anchor="middle" fill="var(--svg-accent-1)" font-size="12.5" font-weight="700">净功 w_net = (T₁-T₂)Δs</text>
          <text id="${uid}-q2-lbl" x="215" y="160" text-anchor="middle" fill="var(--svg-accent-2)" font-size="11.5">放热 q₂ = T₂Δs</text>
          <!-- Legend text on right -->
          <g transform="translate(410, 42)" font-size="12.5" fill="var(--svg-stroke)">
            <text x="0" y="0" font-weight="700">四个可逆过程：</text>
            <text x="0" y="24" fill="var(--svg-accent-1)">1→2：可逆等温吸热（T₁）</text>
            <text x="0" y="46" fill="var(--svg-muted)">2→3：可逆绝热膨胀（s₂）</text>
            <text x="0" y="68" fill="var(--svg-accent-2)">3→4：可逆等温放热（T₂）</text>
            <text x="0" y="90" fill="var(--svg-muted)">4→1：可逆绝热压缩（s₁）</text>
            <text x="0" y="122" font-size="11.5" fill="var(--svg-muted)">提示：T₁↑ 或 T₂↓ → 矩形越高 → η_c↑</text>
          </g>
        </svg>
      </div>
      <div class="diagram-controls">
        <div class="diagram-slider-group">
          <label for="${uid}-t1">高温热源 T<sub>1</sub>：</label>
          <input id="${uid}-t1" type="range" min="400" max="1500" step="20" value="600" oninput="DIAGRAMS.updateCarnot('${uid}')">
          <span id="${uid}-t1v" style="font-family:var(--font-mono);font-weight:700;">600 K</span>
        </div>
        <div class="diagram-slider-group">
          <label for="${uid}-t2">低温热源 T<sub>2</sub>：</label>
          <input id="${uid}-t2" type="range" min="200" max="580" step="10" value="300" oninput="DIAGRAMS.updateCarnot('${uid}')">
          <span id="${uid}-t2v" style="font-family:var(--font-mono);font-weight:700;">300 K</span>
        </div>
      </div>
      <div class="diagram-metrics" id="${uid}-metrics">
        <span class="diagram-metric-pill">卡诺热效率 η<sub>c</sub> = <strong>50.0%</strong></span>
        <span class="diagram-metric-pill">逆卡诺制冷系数 ε<sub>c</sub> = <strong>1.00</strong></span>
        <span class="diagram-metric-pill">逆卡诺供热系数 ε'<sub>c</sub> = <strong>2.00</strong></span>
      </div>
    </div>`;
  },

  updateCarnot(uid) {
    const t1El = document.getElementById(`${uid}-t1`);
    const t2El = document.getElementById(`${uid}-t2`);
    if (!t1El || !t2El) return;
    let t1 = parseInt(t1El.value, 10);
    let t2 = parseInt(t2El.value, 10);
    if (t2 >= t1 - 20) { t2 = t1 - 20; t2El.value = t2; }

    document.getElementById(`${uid}-t1v`).textContent = `${t1} K`;
    document.getElementById(`${uid}-t2v`).textContent = `${t2} K`;

    const yBase = 180, scale = 145 / 1500;
    const y1 = yBase - t1 * scale;
    const y2 = yBase - t2 * scale;

    document.getElementById(`${uid}-wnet`).setAttribute("y", y1.toFixed(1));
    document.getElementById(`${uid}-wnet`).setAttribute("height", Math.max(8, y2 - y1).toFixed(1));
    document.getElementById(`${uid}-q2`).setAttribute("y", y2.toFixed(1));
    document.getElementById(`${uid}-q2`).setAttribute("height", Math.max(4, yBase - y2).toFixed(1));
    document.getElementById(`${uid}-t1line`).setAttribute("y1", y1.toFixed(1));
    document.getElementById(`${uid}-t1line`).setAttribute("y2", y1.toFixed(1));
    document.getElementById(`${uid}-t2line`).setAttribute("y1", y2.toFixed(1));
    document.getElementById(`${uid}-t2line`).setAttribute("y2", y2.toFixed(1));
    document.getElementById(`${uid}-t1lbl`).setAttribute("y", (y1 + 4).toFixed(1));
    document.getElementById(`${uid}-t1lbl`).textContent = `${t1}K`;
    document.getElementById(`${uid}-t2lbl`).setAttribute("y", (y2 + 4).toFixed(1));
    document.getElementById(`${uid}-t2lbl`).textContent = `${t2}K`;
    document.getElementById(`${uid}-wnet-lbl`).setAttribute("y", ((y1 + y2) / 2 + 4).toFixed(1));
    document.getElementById(`${uid}-q2-lbl`).setAttribute("y", ((y2 + yBase) / 2 + 4).toFixed(1));

    const eta = (1 - t2 / t1) * 100;
    const copR = t2 / (t1 - t2);
    const copH = t1 / (t1 - t2);
    document.getElementById(`${uid}-metrics`).innerHTML = `
      <span class="diagram-metric-pill">卡诺热效率 η<sub>c</sub> = <strong>${eta.toFixed(1)}%</strong></span>
      <span class="diagram-metric-pill">逆卡诺制冷系数 ε<sub>c</sub> = <strong>${copR.toFixed(2)}</strong></span>
      <span class="diagram-metric-pill">逆卡诺供热系数 ε'<sub>c</sub> = <strong>${copH.toFixed(2)}</strong></span>
    `;
  },

  polytropicExplorer(uid) {
    return `
    <div class="diagram-card" data-diagram="polytropic" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">交互演示：理想气体多变过程 pv<sup>n</sup> = const 过程线与能量分配</span>
        <span class="tag tag-thermo">空气 κ = 1.4</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 640 215" width="640" height="215" aria-label="多变过程p-v图">
          <line x1="56" y1="186" x2="365" y2="186" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <line x1="56" y1="186" x2="56" y2="20" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <polygon points="365,186 357,182 357,190" fill="var(--svg-stroke)"/>
          <polygon points="56,20 52,28 60,28" fill="var(--svg-stroke)"/>
          <text x="372" y="190" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">v</text>
          <text x="42" y="25" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">p</text>
          <!-- Reference curves passing through (195, 108) -->
          <line x1="90" y1="108" x2="325" y2="108" stroke="var(--svg-grid)" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="195" y1="36" x2="195" y2="178" stroke="var(--svg-grid)" stroke-width="1.5" stroke-dasharray="4,3"/>
          <path d="M 110,48 Q 165,94 315,138" fill="none" stroke="var(--svg-grid)" stroke-width="1.5" stroke-dasharray="4,3"/>
          <path d="M 132,36 Q 178,96 298,158" fill="none" stroke="var(--svg-grid)" stroke-width="1.5" stroke-dasharray="4,3"/>
          <!-- Active highlighted curve -->
          <path id="${uid}-curve" d="M 110,48 Q 165,94 315,138" fill="none" stroke="var(--svg-accent-1)" stroke-width="2.8"/>
          <circle cx="195" cy="108" r="4.5" fill="var(--svg-stroke)"/>
          <text x="204" y="102" fill="var(--svg-stroke)" font-size="11.5" font-weight="700">状态 1</text>
          <text x="328" y="112" fill="var(--svg-muted)" font-size="10.5">n=0 定压</text>
          <text x="200" y="34" fill="var(--svg-muted)" font-size="10.5">n=±∞ 定容</text>
          <text x="318" y="142" fill="var(--svg-muted)" font-size="10.5">n=1 定温</text>
          <text x="298" y="170" fill="var(--svg-muted)" font-size="10.5">n=κ 绝热</text>
          <g id="${uid}-info" transform="translate(400, 38)" font-size="12.5" fill="var(--svg-stroke)">
            <text x="0" y="0" font-weight="700" fill="var(--svg-accent-1)">当前：定温过程（n = 1）</text>
            <text x="0" y="28">过程方程：pv = const（T = const）</text>
            <text x="0" y="52">技术功 / 膨胀功：w_t / w = 1</text>
            <text x="0" y="76">吸热转内能比例：Δu / q = 0%</text>
            <text x="0" y="100">吸热转膨胀功比例：w / q = 100%</text>
            <text x="0" y="126" fill="var(--svg-muted)" font-size="11.5">口诀：越靠近纵轴，n 的绝对值越大。</text>
          </g>
        </svg>
      </div>
      <div class="diagram-controls">
        <button class="btn btn-sm" type="button" onclick="DIAGRAMS.setPoly('${uid}','isobar')">n = 0（定压）</button>
        <button class="btn btn-sm" type="button" onclick="DIAGRAMS.setPoly('${uid}','isotherm')">n = 1（定温）</button>
        <button class="btn btn-sm" type="button" onclick="DIAGRAMS.setPoly('${uid}','isentropic')">n = κ（可逆绝热）</button>
        <button class="btn btn-sm" type="button" onclick="DIAGRAMS.setPoly('${uid}','isochor')">n = ±∞（定容）</button>
      </div>
    </div>`;
  },

  setPoly(uid, kind) {
    const map = {
      isobar: {
        d: "M 90,108 L 325,108",
        lines: ["当前：定压过程（n = 0）", "过程方程：p = const（v / T = const）", "技术功 / 膨胀功：w_t = 0", "吸热转内能比例：Δu / q = 1/κ ≈ 71.4%", "吸热转膨胀功比例：w / q = (κ-1)/κ ≈ 28.6%"]
      },
      isotherm: {
        d: "M 110,48 Q 165,94 315,138",
        lines: ["当前：定温过程（n = 1）", "过程方程：pv = const（等边双曲线）", "技术功 / 膨胀功：w_t / w = 1", "吸热转内能比例：Δu / q = 0%", "吸热转膨胀功比例：w / q = 100%"]
      },
      isentropic: {
        d: "M 132,36 Q 178,96 298,158",
        lines: ["当前：可逆绝热/定熵过程（n = κ）", "过程方程：pv^κ = const（s = const）", "技术功 / 膨胀功：w_t / w = κ", "热量交换：q = 0（绝热）", "功与内能关系：w = -Δu（膨胀必降温）"]
      },
      isochor: {
        d: "M 195,36 L 195,178",
        lines: ["当前：定容过程（n = ±∞）", "过程方程：v = const（p / T = const）", "膨胀功：w = 0", "吸热转内能比例：Δu / q = 100%", "吸热转膨胀功比例：w / q = 0%"]
      }
    };
    const cfg = map[kind];
    const curve = document.getElementById(`${uid}-curve`);
    const info = document.getElementById(`${uid}-info`);
    if (!curve || !info) return;
    curve.setAttribute("d", cfg.d);
    info.innerHTML = `
      <text x="0" y="0" font-weight="700" fill="var(--svg-accent-1)">${cfg.lines[0]}</text>
      <text x="0" y="28">${cfg.lines[1]}</text>
      <text x="0" y="52">${cfg.lines[2]}</text>
      <text x="0" y="76">${cfg.lines[3]}</text>
      <text x="0" y="100">${cfg.lines[4]}</text>
      <text x="0" y="126" fill="var(--svg-muted)" font-size="11.5">口诀：越靠近纵轴，n 的绝对值越大。</text>
    `;
  },

  waterTsDome(uid) {
    return `
    <div class="diagram-card" data-diagram="water_ts" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">技术图解：水定压汽化 T-s 相图（一点、两线、三区、五态）</span>
        <span class="tag tag-neutral">对应第 160 / 205 题</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 660 235" width="660" height="235" aria-label="水蒸气T-s相图">
          <line x1="56" y1="205" x2="430" y2="205" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <line x1="56" y1="205" x2="56" y2="20" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <polygon points="430,205 422,201 422,209" fill="var(--svg-stroke)"/>
          <polygon points="56,20 52,28 60,28" fill="var(--svg-stroke)"/>
          <text x="436" y="209" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">s</text>
          <text x="42" y="26" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">T</text>
          <!-- Vapor dome -->
          <path d="M 105,195 Q 158,64 218,52 Q 285,64 338,195" fill="var(--svg-fill-2)" stroke="none"/>
          <path d="M 105,195 Q 158,64 218,52" fill="none" stroke="var(--svg-accent-2)" stroke-width="2.2"/>
          <path d="M 218,52 Q 285,64 338,195" fill="none" stroke="var(--svg-accent-1)" stroke-width="2.2"/>
          <!-- Critical point K -->
          <circle cx="218" cy="52" r="4.5" fill="var(--svg-accent-1)"/>
          <text x="218" y="40" text-anchor="middle" fill="var(--svg-accent-1)" font-size="12" font-weight="700">临界点 K (374.15°C)</text>
          <!-- Constant pressure isobar -->
          <path d="M 110,174 Q 134,142 146,120 L 296,120 Q 332,96 376,56" fill="none" stroke="var(--svg-stroke)" stroke-width="2.2"/>
          <!-- 5 states dots -->
          <circle cx="118" cy="162" r="3.5" fill="var(--svg-stroke)"/>
          <circle cx="146" cy="120" r="3.5" fill="var(--svg-accent-2)"/>
          <circle cx="220" cy="120" r="3.5" fill="var(--svg-accent-4)"/>
          <circle cx="296" cy="120" r="3.5" fill="var(--svg-accent-1)"/>
          <circle cx="356" cy="76" r="3.5" fill="var(--svg-stroke)"/>
          <text x="95" y="162" text-anchor="end" fill="var(--svg-stroke)" font-size="11">①过冷水</text>
          <text x="142" y="110" text-anchor="end" fill="var(--svg-accent-2)" font-size="11" font-weight="700">②饱和水(x=0)</text>
          <text x="220" y="138" text-anchor="middle" fill="var(--svg-accent-4)" font-size="11" font-weight="700">③湿蒸汽(0&lt;x&lt;1)</text>
          <text x="304" y="114" fill="var(--svg-accent-1)" font-size="11" font-weight="700">④干饱和汽(x=1)</text>
          <text x="364" y="72" fill="var(--svg-stroke)" font-size="11">⑤过热蒸汽</text>
          <!-- 3 regions labels -->
          <text x="90" y="114" fill="var(--svg-muted)" font-size="11">未饱和液区</text>
          <text x="220" y="176" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">湿蒸汽两相区</text>
          <text x="366" y="148" fill="var(--svg-muted)" font-size="11">过热蒸汽区</text>
          <!-- Right summary legend -->
          <g transform="translate(465, 34)" font-size="12" fill="var(--svg-stroke)">
            <text x="0" y="0" font-weight="700">记忆口诀速览：</text>
            <text x="0" y="24" fill="var(--svg-accent-1)">• 一点：临界点 K</text>
            <text x="0" y="46" fill="var(--svg-accent-2)">• 两线：x=0 液线 / x=1 汽线</text>
            <text x="0" y="68">• 三区：过冷 / 湿汽 / 过热</text>
            <text x="0" y="90">• 五态：图上 ① 至 ⑤</text>
            <text x="0" y="118" fill="var(--svg-muted)" font-size="11">• 汽化潜热 r = h'' - h'</text>
            <text x="0" y="138" fill="var(--svg-muted)" font-size="11">• 压力升高 → 水平段缩短</text>
            <text x="0" y="158" fill="var(--svg-muted)" font-size="11">• 临界点处 r = 0</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  nozzleDiffuser(uid) {
    return `
    <div class="diagram-card" data-diagram="nozzle" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">技术图解：喷管与扩压管截面积随马赫数 Ma 的变化规律</span>
        <span class="tag tag-thermo">dA/A = (Ma<sup>2</sup> - 1) dc/c</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 660 180" width="660" height="180" aria-label="喷管与扩压管几何外形图">
          <!-- Subsonic Nozzle -->
          <g transform="translate(15, 16)">
            <text x="72" y="12" text-anchor="middle" fill="var(--svg-stroke)" font-size="12" font-weight="700">亚音速喷管 (Ma&lt;1)</text>
            <path d="M 16,28 L 128,48 M 16,108 L 128,88" stroke="var(--svg-accent-1)" stroke-width="2.2"/>
            <line x1="25" y1="68" x2="115" y2="68" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4,3"/>
            <polygon points="118,68 110,64 110,72" fill="var(--svg-muted)"/>
            <text x="72" y="128" text-anchor="middle" fill="var(--svg-muted)" font-size="11">收缩形 · 出口 Ma ≤ 1</text>
          </g>
          <!-- Supersonic Nozzle / Laval -->
          <g transform="translate(185, 16)">
            <text x="86" y="12" text-anchor="middle" fill="var(--svg-stroke)" font-size="12" font-weight="700">缩放形拉瓦尔喷管</text>
            <path d="M 12,26 Q 72,48 86,48 Q 104,48 162,24 M 12,110 Q 72,88 86,88 Q 104,88 162,112" fill="none" stroke="var(--svg-accent-1)" stroke-width="2.2"/>
            <line x1="86" y1="48" x2="86" y2="88" stroke="var(--svg-accent-4)" stroke-dasharray="3,2"/>
            <text x="44" y="72" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">Ma&lt;1</text>
            <text x="86" y="102" text-anchor="middle" fill="var(--svg-accent-4)" font-size="10" font-weight="700">喉部Ma=1</text>
            <text x="130" y="72" text-anchor="middle" fill="var(--svg-accent-1)" font-size="10.5" font-weight="700">Ma&gt;1</text>
            <text x="86" y="128" text-anchor="middle" fill="var(--svg-muted)" font-size="11">亚音速入口 → 超音速出口</text>
          </g>
          <!-- Subsonic Diffuser -->
          <g transform="translate(380, 16)">
            <text x="64" y="12" text-anchor="middle" fill="var(--svg-stroke)" font-size="12" font-weight="700">亚音速扩压管 (Ma&lt;1)</text>
            <path d="M 14,48 L 114,28 M 14,88 L 114,108" stroke="var(--svg-accent-2)" stroke-width="2.2"/>
            <text x="64" y="128" text-anchor="middle" fill="var(--svg-muted)" font-size="11">扩张形 · 减速升压</text>
          </g>
          <!-- Supersonic Diffuser -->
          <g transform="translate(520, 16)">
            <text x="64" y="12" text-anchor="middle" fill="var(--svg-stroke)" font-size="12" font-weight="700">超音速扩压管 (Ma&gt;1)</text>
            <path d="M 14,28 L 114,48 M 14,108 L 114,88" stroke="var(--svg-accent-2)" stroke-width="2.2"/>
            <text x="64" y="128" text-anchor="middle" fill="var(--svg-muted)" font-size="11">收缩形 · 减速升压</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  compressorPv(uid) {
    return `
    <div class="diagram-card" data-diagram="compressor" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">技术图解：压气机三种压缩耗功对比与两级压缩中间冷却省功面积</span>
        <span class="tag tag-thermo">p<sub>2</sub> = √(p<sub>1</sub>p<sub>3</sub>)</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 650 215" width="650" height="215" aria-label="压气机p-v图">
          <!-- Left: 3 processes -->
          <g transform="translate(15, 10)">
            <text x="150" y="14" text-anchor="middle" fill="var(--svg-stroke)" font-size="12.5" font-weight="700">单级三种压缩过程耗功比较</text>
            <line x1="48" y1="185" x2="285" y2="185" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="48" y1="185" x2="48" y2="26" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="48" y1="54" x2="260" y2="54" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="48" y1="158" x2="256" y2="158" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <text x="42" y="58" text-anchor="end" fill="var(--svg-muted)" font-size="11">p₂</text>
            <text x="42" y="162" text-anchor="end" fill="var(--svg-muted)" font-size="11">p₁</text>
            <!-- Isothermal (leftmost, smallest area) -->
            <path d="M 248,158 Q 165,134 112,54" fill="none" stroke="var(--svg-accent-3)" stroke-width="2.2"/>
            <!-- Polytropic (middle) -->
            <path d="M 248,158 Q 186,125 148,54" fill="none" stroke="var(--svg-accent-2)" stroke-width="2.2"/>
            <!-- Isentropic (rightmost, largest area) -->
            <path d="M 248,158 Q 204,118 182,54" fill="none" stroke="var(--svg-accent-1)" stroke-width="2.2"/>
            <text x="96" y="45" fill="var(--svg-accent-3)" font-size="11" font-weight="700">等温(最省)</text>
            <text x="148" y="45" text-anchor="middle" fill="var(--svg-accent-2)" font-size="11" font-weight="700">多变</text>
            <text x="195" y="45" fill="var(--svg-accent-1)" font-size="11" font-weight="700">等熵(最耗)</text>
          </g>
          <!-- Right: Two-stage intercooling -->
          <g transform="translate(335, 10)">
            <text x="150" y="14" text-anchor="middle" fill="var(--svg-stroke)" font-size="12.5" font-weight="700">两级压缩 + 级间冷却省功示意</text>
            <line x1="48" y1="185" x2="285" y2="185" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="48" y1="185" x2="48" y2="26" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="48" y1="48" x2="260" y2="48" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="48" y1="108" x2="240" y2="108" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <line x1="48" y1="160" x2="252" y2="160" stroke="var(--svg-muted)" stroke-dasharray="4,3"/>
            <text x="42" y="52" text-anchor="end" fill="var(--svg-muted)" font-size="11">p₃</text>
            <text x="42" y="112" text-anchor="end" fill="var(--svg-accent-2)" font-size="11" font-weight="700">p₂</text>
            <text x="42" y="164" text-anchor="end" fill="var(--svg-muted)" font-size="11">p₁</text>
            <!-- Saved work shaded area -->
            <path d="M 196,108 L 154,108 Q 140,78 124,48 L 166,48 Q 182,78 196,108 Z" fill="var(--svg-fill-3)" stroke="none"/>
            <!-- Single stage dashed extension -->
            <path d="M 196,108 Q 182,78 166,48" fill="none" stroke="var(--svg-accent-1)" stroke-width="1.8" stroke-dasharray="5,3"/>
            <!-- Two-stage actual path -->
            <path d="M 244,160 Q 218,136 196,108 L 154,108 Q 140,78 124,48" fill="none" stroke="var(--svg-stroke)" stroke-width="2.4"/>
            <text x="160" y="84" text-anchor="middle" fill="var(--svg-accent-3)" font-size="11" font-weight="700">省功</text>
            <text x="174" y="122" text-anchor="middle" fill="var(--svg-accent-2)" font-size="10.5">定压中冷</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  iceMixedCycle(uid) {
    return `
    <div class="diagram-card" data-diagram="ice_mixed" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">标准作图：往复式内燃机混合加热理想循环（萨巴德循环）p-v 图与 T-s 图</span>
        <span class="tag tag-neutral">对应第 232 题</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 680 245" width="680" height="245" aria-label="内燃机混合加热循环p-v与T-s图">
          <!-- Left: p-v -->
          <g transform="translate(12, 10)">
            <text x="150" y="16" text-anchor="middle" fill="var(--svg-stroke)" font-size="13" font-weight="700">混合加热循环 p-v 图</text>
            <line x1="46" y1="205" x2="295" y2="205" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="46" y1="205" x2="46" y2="28" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <polygon points="295,205 287,201 287,209" fill="var(--svg-stroke)"/>
            <polygon points="46,28 42,36 50,36" fill="var(--svg-stroke)"/>
            <text x="301" y="209" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">v</text>
            <text x="35" y="34" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">p</text>
            <!-- Cycle 1-2-3-4-5-1 -->
            <path d="M 255,180 Q 158,162 102,102 L 102,50 L 164,50 Q 204,108 255,136 Z" fill="var(--svg-fill-1)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
            <!-- Points -->
            <circle cx="255" cy="180" r="3.5" fill="var(--svg-stroke)"/>
            <circle cx="102" cy="102" r="3.5" fill="var(--svg-stroke)"/>
            <circle cx="102" cy="50" r="3.5" fill="var(--svg-accent-1)"/>
            <circle cx="164" cy="50" r="3.5" fill="var(--svg-accent-1)"/>
            <circle cx="255" cy="136" r="3.5" fill="var(--svg-accent-2)"/>
            <text x="263" y="185" fill="var(--svg-stroke)" font-size="12" font-weight="700">1</text>
            <text x="89" y="106" fill="var(--svg-stroke)" font-size="12" font-weight="700">2</text>
            <text x="89" y="52" fill="var(--svg-accent-1)" font-size="12" font-weight="700">3</text>
            <text x="170" y="46" fill="var(--svg-accent-1)" font-size="12" font-weight="700">4</text>
            <text x="263" y="138" fill="var(--svg-accent-2)" font-size="12" font-weight="700">5</text>
            <text x="133" y="40" text-anchor="middle" fill="var(--svg-accent-1)" font-size="10.5">q₁p (定压)</text>
            <text x="73" y="79" text-anchor="middle" fill="var(--svg-accent-1)" font-size="10.5">q₁v</text>
            <text x="275" y="162" fill="var(--svg-accent-2)" font-size="10.5">q₂</text>
            <text x="148" y="196" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">1→2 绝热压缩</text>
            <text x="220" y="88" fill="var(--svg-muted)" font-size="10.5">4→5 绝热膨胀</text>
          </g>
          <!-- Right: T-s -->
          <g transform="translate(362, 10)">
            <text x="150" y="16" text-anchor="middle" fill="var(--svg-stroke)" font-size="13" font-weight="700">混合加热循环 T-s 图</text>
            <line x1="46" y1="205" x2="295" y2="205" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="46" y1="205" x2="46" y2="28" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <polygon points="295,205 287,201 287,209" fill="var(--svg-stroke)"/>
            <polygon points="46,28 42,36 50,36" fill="var(--svg-stroke)"/>
            <text x="301" y="209" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">s</text>
            <text x="35" y="34" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">T</text>
            <!-- 1->2 vertical up, 2->3 steeper curve, 3->4 flatter curve, 4->5 vertical down, 5->1 curve -->
            <path d="M 105,176 L 105,122 Q 134,94 166,72 Q 208,58 248,46 L 248,128 Q 186,158 105,176 Z" fill="var(--svg-fill-1)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
            <circle cx="105" cy="176" r="3.5" fill="var(--svg-stroke)"/>
            <circle cx="105" cy="122" r="3.5" fill="var(--svg-stroke)"/>
            <circle cx="166" cy="72" r="3.5" fill="var(--svg-accent-1)"/>
            <circle cx="248" cy="46" r="3.5" fill="var(--svg-accent-1)"/>
            <circle cx="248" cy="128" r="3.5" fill="var(--svg-accent-2)"/>
            <text x="92" y="182" fill="var(--svg-stroke)" font-size="12" font-weight="700">1</text>
            <text x="92" y="124" fill="var(--svg-stroke)" font-size="12" font-weight="700">2</text>
            <text x="158" y="64" fill="var(--svg-accent-1)" font-size="12" font-weight="700">3</text>
            <text x="256" y="48" fill="var(--svg-accent-1)" font-size="12" font-weight="700">4</text>
            <text x="256" y="132" fill="var(--svg-accent-2)" font-size="12" font-weight="700">5</text>
            <text x="115" y="84" text-anchor="end" fill="var(--svg-accent-1)" font-size="10.5">2→3 定容</text>
            <text x="115" y="97" text-anchor="end" fill="var(--svg-muted)" font-size="9.5">(坡度更陡)</text>
            <text x="204" y="38" text-anchor="middle" fill="var(--svg-accent-1)" font-size="10.5">3→4 定压(较缓)</text>
            <text x="184" y="176" fill="var(--svg-accent-2)" font-size="10.5">5→1 定容放热</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  rankineCycle(uid) {
    return `
    <div class="diagram-card" data-diagram="rankine" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">技术图解：基本蒸汽动力装置——朗肯循环 T-s 图</span>
        <span class="tag tag-neutral">对应第 242 题</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 660 230" width="660" height="230" aria-label="朗肯循环T-s图">
          <line x1="56" y1="200" x2="410" y2="200" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <line x1="56" y1="200" x2="56" y2="20" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <polygon points="410,200 402,196 402,204" fill="var(--svg-stroke)"/>
          <polygon points="56,20 52,28 60,28" fill="var(--svg-stroke)"/>
          <text x="416" y="204" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">s</text>
          <text x="42" y="26" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">T</text>
          <!-- Dome -->
          <path d="M 96,192 Q 152,66 212,56 Q 278,66 332,192" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4,3"/>
          <!-- Rankine cycle 4-a-b-1-2-3-4 -->
          <path d="M 118,162 L 118,150 Q 134,122 152,98 L 284,98 Q 318,76 346,48 L 346,162 Z" fill="var(--svg-fill-1)" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <circle cx="346" cy="48" r="4" fill="var(--svg-accent-1)"/>
          <circle cx="346" cy="162" r="4" fill="var(--svg-accent-2)"/>
          <circle cx="118" cy="162" r="4" fill="var(--svg-accent-2)"/>
          <circle cx="118" cy="150" r="3.5" fill="var(--svg-stroke)"/>
          <text x="355" y="48" fill="var(--svg-accent-1)" font-size="12" font-weight="700">1 (过热新汽)</text>
          <text x="355" y="166" fill="var(--svg-accent-2)" font-size="12" font-weight="700">2 (排汽)</text>
          <text x="104" y="168" text-anchor="end" fill="var(--svg-accent-2)" font-size="12" font-weight="700">3</text>
          <text x="104" y="148" text-anchor="end" fill="var(--svg-stroke)" font-size="12" font-weight="700">4</text>
          <text x="230" y="88" text-anchor="middle" fill="var(--svg-accent-1)" font-size="11.5" font-weight="700">4→1 锅炉定压吸热 q₁</text>
          <text x="232" y="178" text-anchor="middle" fill="var(--svg-accent-2)" font-size="11.5" font-weight="700">2→3 凝汽器定压放热 q₂</text>
          <g transform="translate(442, 34)" font-size="12" fill="var(--svg-stroke)">
            <text x="0" y="0" font-weight="700">四过程与效率提升：</text>
            <text x="0" y="24">1→2：汽轮机定熵膨胀做功</text>
            <text x="0" y="46">2→3：凝汽器定压放热凝结</text>
            <text x="0" y="68">3→4：给水泵定熵压缩升压</text>
            <text x="0" y="90">4→1：锅炉/过热器定压吸热</text>
            <text x="0" y="122" fill="var(--svg-accent-3)" font-weight="700">提效三板斧：</text>
            <text x="0" y="144" fill="var(--svg-muted)" font-size="11.5">• 初温 t₁ ↑、初压 p₁ ↑、背压 p₂ ↓</text>
            <text x="0" y="164" fill="var(--svg-muted)" font-size="11.5">• 蒸汽再热 + 抽汽回热</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  refrigerationCycle(uid) {
    return `
    <div class="diagram-card" data-diagram="refrigeration" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">标准作图：蒸汽压缩制冷循环 T-s 图（含四大设备标注）与 p-h 图特征</span>
        <span class="tag tag-neutral">对应第 246 / 251 / 252 题</span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 680 245" width="680" height="245" aria-label="蒸汽压缩制冷循环T-s与p-h图">
          <!-- Left: T-s -->
          <g transform="translate(10, 10)">
            <text x="165" y="16" text-anchor="middle" fill="var(--svg-stroke)" font-size="13" font-weight="700">蒸汽压缩制冷循环 T-s 图（逆时针）</text>
            <line x1="44" y1="205" x2="320" y2="205" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="44" y1="205" x2="44" y2="28" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <polygon points="320,205 312,201 312,209" fill="var(--svg-stroke)"/>
            <polygon points="44,28 40,36 48,36" fill="var(--svg-stroke)"/>
            <text x="326" y="209" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">s</text>
            <text x="32" y="34" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">T</text>
            <!-- Vapor Dome -->
            <path d="M 88,195 Q 142,60 198,52 Q 258,60 306,195" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4,3"/>
            <!-- 5->1 Evaporator -->
            <line x1="146" y1="158" x2="278" y2="158" stroke="var(--svg-accent-2)" stroke-width="2.5"/>
            <!-- 1->2 Compressor (vertical up) -->
            <line x1="278" y1="158" x2="278" y2="54" stroke="var(--svg-accent-1)" stroke-width="2.5"/>
            <!-- 2->3->4 Condenser -->
            <path d="M 278,54 Q 260,78 248,92 L 132,92" fill="none" stroke="var(--svg-accent-4)" stroke-width="2.5"/>
            <!-- 4->5 Expansion valve (dashed right-down) -->
            <line x1="132" y1="92" x2="146" y2="158" stroke="var(--svg-stroke)" stroke-width="2.2" stroke-dasharray="5,3"/>
            <!-- Dots -->
            <circle cx="278" cy="158" r="3.5" fill="var(--svg-stroke)"/>
            <circle cx="278" cy="54" r="3.5" fill="var(--svg-accent-1)"/>
            <circle cx="248" cy="92" r="3" fill="var(--svg-accent-4)"/>
            <circle cx="132" cy="92" r="3.5" fill="var(--svg-accent-4)"/>
            <circle cx="146" cy="158" r="3.5" fill="var(--svg-accent-2)"/>
            <text x="288" y="166" fill="var(--svg-stroke)" font-size="11.5" font-weight="700">1</text>
            <text x="288" y="56" fill="var(--svg-accent-1)" font-size="11.5" font-weight="700">2</text>
            <text x="252" y="106" fill="var(--svg-accent-4)" font-size="11">3</text>
            <text x="120" y="92" text-anchor="end" fill="var(--svg-accent-4)" font-size="11.5" font-weight="700">4</text>
            <text x="135" y="172" text-anchor="end" fill="var(--svg-accent-2)" font-size="11.5" font-weight="700">5</text>
            <!-- Device Labels -->
            <text x="286" y="112" fill="var(--svg-accent-1)" font-size="11" font-weight="700">压缩机</text>
            <text x="190" y="83" text-anchor="middle" fill="var(--svg-accent-4)" font-size="11" font-weight="700">冷凝器 (T_k)</text>
            <text x="54" y="122" fill="var(--svg-stroke)" font-size="10.5" font-weight="700">膨胀阀</text>
            <text x="54" y="136" fill="var(--svg-muted)" font-size="9.5">(虚线熵增)</text>
            <text x="212" y="176" text-anchor="middle" fill="var(--svg-accent-2)" font-size="11" font-weight="700">蒸发器 (T₀, q₂)</text>
          </g>
          <!-- Right: p-h diagram -->
          <g transform="translate(366, 10)">
            <text x="150" y="16" text-anchor="middle" fill="var(--svg-stroke)" font-size="13" font-weight="700">压-焓图 (p-h 图)：线段即热量/功量</text>
            <line x1="44" y1="205" x2="296" y2="205" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <line x1="44" y1="205" x2="44" y2="28" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <polygon points="296,205 288,201 288,209" fill="var(--svg-stroke)"/>
            <polygon points="44,28 40,36 48,36" fill="var(--svg-stroke)"/>
            <text x="302" y="209" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">h</text>
            <text x="32" y="34" fill="var(--svg-stroke)" font-size="13" font-style="italic" font-family="var(--font-serif)">p</text>
            <!-- Dome -->
            <path d="M 88,195 Q 124,66 178,56 Q 238,66 254,195" fill="none" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4,3"/>
            <!-- Cycle: 4->5 vertical (h4=h5!), 5->1 horiz, 1->2 tilted right-up, 2->4 horiz -->
            <path d="M 118,90 L 118,158 L 244,158 L 278,90 Z" fill="var(--svg-fill-2)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
            <text x="110" y="88" text-anchor="end" fill="var(--svg-stroke)" font-size="11.5" font-weight="700">4</text>
            <text x="110" y="162" text-anchor="end" fill="var(--svg-stroke)" font-size="11.5" font-weight="700">5</text>
            <text x="250" y="164" fill="var(--svg-stroke)" font-size="11.5" font-weight="700">1</text>
            <text x="284" y="92" fill="var(--svg-stroke)" font-size="11.5" font-weight="700">2</text>
            <!-- Horizontal enthalpy segments -->
            <line x1="118" y1="180" x2="244" y2="180" stroke="var(--svg-accent-2)" stroke-width="1.8"/>
            <text x="181" y="194" text-anchor="middle" fill="var(--svg-accent-2)" font-size="11" font-weight="700">q₂ = h₁ - h₅</text>
            <line x1="244" y1="180" x2="278" y2="180" stroke="var(--svg-accent-1)" stroke-width="1.8"/>
            <text x="268" y="194" text-anchor="middle" fill="var(--svg-accent-1)" font-size="10.5" font-weight="700">w</text>
            <text x="198" y="82" text-anchor="middle" fill="var(--svg-accent-4)" font-size="11" font-weight="700">q₁ = h₂ - h₄</text>
            <text x="78" y="128" fill="var(--svg-muted)" font-size="10">h₄=h₅</text>
          </g>
        </svg>
      </div>
    </div>`;
  },

  heatExchangerFlow(uid) {
    return `
    <div class="diagram-card" data-diagram="hx" data-uid="${uid}">
      <div class="diagram-head">
        <span class="diagram-title">交互演示：顺流 vs 逆流换热器沿程温度分布与对数平均温差 Δt<sub>m</sub> 对比</span>
        <span class="tag tag-heat">Δt<sub>m,逆流</sub> &gt; Δt<sub>m,顺流</sub></span>
      </div>
      <div class="diagram-svg-wrap">
        <svg viewBox="0 0 660 200" width="660" height="200" aria-label="顺流与逆流温度分布对比">
          <!-- Parallel Flow -->
          <g transform="translate(15, 10)">
            <text x="145" y="14" text-anchor="middle" fill="var(--svg-stroke)" font-size="12.5" font-weight="700">顺流换热器（Parallel Flow）</text>
            <line x1="42" y1="170" x2="265" y2="170" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="42" y1="170" x2="42" y2="26" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <path id="${uid}-p-hot" d="M 55,44 Q 145,76 250,94" fill="none" stroke="var(--svg-accent-1)" stroke-width="2.5"/>
            <path id="${uid}-p-cold" d="M 55,152 Q 145,126 250,114" fill="none" stroke="var(--svg-accent-2)" stroke-width="2.5"/>
            <text x="55" y="38" fill="var(--svg-accent-1)" font-size="11" font-family="var(--font-mono)" id="${uid}-ph1">120°C</text>
            <text x="252" y="92" fill="var(--svg-accent-1)" font-size="11" font-family="var(--font-mono)" id="${uid}-ph2">70°C</text>
            <text x="55" y="166" fill="var(--svg-accent-2)" font-size="11" font-family="var(--font-mono)" id="${uid}-pc1">20°C</text>
            <text x="252" y="124" fill="var(--svg-accent-2)" font-size="11" font-family="var(--font-mono)" id="${uid}-pc2">55°C</text>
            <text x="152" y="187" text-anchor="middle" fill="var(--svg-muted)" font-size="11">同向流动：冷出口恒低于热出口</text>
          </g>
          <!-- Counter Flow -->
          <g transform="translate(345, 10)">
            <text x="145" y="14" text-anchor="middle" fill="var(--svg-stroke)" font-size="12.5" font-weight="700">逆流换热器（Counter Flow）</text>
            <line x1="42" y1="170" x2="265" y2="170" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <line x1="42" y1="170" x2="42" y2="26" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <path id="${uid}-c-hot" d="M 55,44 Q 145,70 250,94" fill="none" stroke="var(--svg-accent-1)" stroke-width="2.5"/>
            <path id="${uid}-c-cold" d="M 55,114 Q 145,132 250,152" fill="none" stroke="var(--svg-accent-2)" stroke-width="2.5"/>
            <text x="55" y="38" fill="var(--svg-accent-1)" font-size="11" font-family="var(--font-mono)" id="${uid}-ch1">120°C</text>
            <text x="252" y="92" fill="var(--svg-accent-1)" font-size="11" font-family="var(--font-mono)" id="${uid}-ch2">70°C</text>
            <text x="55" y="106" fill="var(--svg-accent-2)" font-size="11" font-family="var(--font-mono)" id="${uid}-cc2">55°C</text>
            <text x="252" y="166" fill="var(--svg-accent-2)" font-size="11" font-family="var(--font-mono)" id="${uid}-cc1">20°C</text>
            <text x="152" y="187" text-anchor="middle" fill="var(--svg-accent-3)" font-size="11" font-weight="700">反向流动：沿程温差均匀，Δt_m 更大</text>
          </g>
        </svg>
      </div>
      <div class="diagram-controls">
        <div class="diagram-slider-group">
          <label for="${uid}-tc2">调节冷流体出口温度 t<sub>2</sub>''：</label>
          <input id="${uid}-tc2" type="range" min="35" max="66" step="1" value="55" oninput="DIAGRAMS.updateHx('${uid}', this.value)">
          <span id="${uid}-tc2v" style="font-family:var(--font-mono);font-weight:700;">55 °C</span>
        </div>
        <span style="color:var(--text-muted);font-size:12px;">（固定热流体 120°C→70°C，冷流体入口 20°C）</span>
      </div>
      <div class="diagram-metrics" id="${uid}-hx-metrics">
        <span class="diagram-metric-pill">顺流 Δt<sub>m</sub> = <strong>44.8 °C</strong></span>
        <span class="diagram-metric-pill" style="border-color:var(--ok-border);color:var(--ok-text);">逆流 Δt<sub>m</sub> = <strong>57.2 °C</strong>（提升 +27.7%）</span>
      </div>
    </div>`;
  },

  updateHx(uid, tc2Str) {
    const th1 = 120, th2 = 70, tc1 = 20, tc2 = parseFloat(tc2Str);
    const lmtd = (a, b) => Math.abs(a - b) < 1e-6 ? a : (a - b) / Math.log(a / b);
    const dtP = lmtd(th1 - tc1, th2 - tc2);
    const dtC = lmtd(th1 - tc2, th2 - tc1);
    const gain = ((dtC - dtP) / dtP) * 100;

    document.getElementById(`${uid}-tc2v`).textContent = `${tc2} °C`;
    document.getElementById(`${uid}-pc2`).textContent = `${tc2}°C`;
    document.getElementById(`${uid}-cc2`).textContent = `${tc2}°C`;

    const y = (t) => 170 - (t / 135) * 140;
    const yc2 = y(tc2);
    document.getElementById(`${uid}-p-cold`).setAttribute("d", `M 55,${y(tc1).toFixed(1)} Q 145,${((y(tc1)+yc2)/2 - 6).toFixed(1)} 250,${yc2.toFixed(1)}`);
    document.getElementById(`${uid}-c-cold`).setAttribute("d", `M 55,${yc2.toFixed(1)} Q 145,${((y(tc1)+yc2)/2 + 3).toFixed(1)} 250,${y(tc1).toFixed(1)}`);
    document.getElementById(`${uid}-hx-metrics`).innerHTML = `
      <span class="diagram-metric-pill">顺流 Δt<sub>m</sub> = <strong>${dtP.toFixed(1)} °C</strong></span>
      <span class="diagram-metric-pill" style="border-color:var(--ok-border);color:var(--ok-text);">逆流 Δt<sub>m</sub> = <strong>${dtC.toFixed(1)} °C</strong>（提升 +${gain.toFixed(1)}%）</span>
    `;
  }
};
