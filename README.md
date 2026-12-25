# Karan Kumar · Digital hardware portfolio

[**Open the portfolio**](https://krnroyy.github.io/responsive-personal-portfolio/) · [Resume (PDF)](https://krnroyy.github.io/responsive-personal-portfolio/assets/karan-kumar-resume.pdf) · [GitHub profile](https://github.com/Krnroyy) · [LinkedIn](https://www.linkedin.com/in/krnroyy/)

I’m an ECE student at IIIT Bhagalpur. This site brings together my Verilog and SystemVerilog projects in RTL design, verification, FPGA implementation and ASIC physical design. Each case study links to the design files and the tests behind the results.

## Explore the hardware

[**Inspect the 45 nm ALU layout**](https://krnroyy.github.io/responsive-personal-portfolio/#explorer) — Step through seven views in Cadence Innovus, from floorplanning to routed standard cells.

<a href="https://krnroyy.github.io/responsive-personal-portfolio/#explorer"><img src="01_final_layout.png" width="49%" alt="Final 45 nm ALU layout in Cadence Innovus"></a>
<a href="https://krnroyy.github.io/responsive-personal-portfolio/#explorer"><img src="07_zoomed_standard_cell_routing.png" width="49%" alt="Routed connections between standard cells in the same ALU"></a>

[**Try the hardware lab**](https://krnroyy.github.io/responsive-personal-portfolio/#labs) — Step through a pipeline stall, change a logic input or pause an AXI receiver. The browser models illustrate design behaviour. The project repositories contain the RTL and verification evidence.

## Projects

| Case study | Design and verification | Source |
| --- | --- | --- |
| [Pipelined 8-bit ALU](https://krnroyy.github.io/responsive-personal-portfolio/case.html?project=alu) | Implemented the same RTL in Cadence at 45 nm and OpenROAD on SKY130HD. PVS reported zero DRC violations and an LVS match for the 45 nm layout. | [Code](https://github.com/Krnroyy/pipelined-8bit-alu) |
| [Five-stage RV32I subset processor](https://krnroyy.github.io/responsive-personal-portfolio/case.html?project=rv) | Built forwarding and hazard control, covered 37/37 instruction bins in UVM and ran a dependency test on a ZCU104. | [Code](https://github.com/Krnroyy/rv32i-pipelined-processor) |
| [AXI4-Stream FIFO](https://krnroyy.github.io/responsive-personal-portfolio/case.html?project=fifo) | Caught an injected read-during-stall fault in both simulation and formal verification. | [Code](https://github.com/Krnroyy/axi4-stream-fifo) |
| [FPGA image encryption](https://krnroyy.github.io/responsive-personal-portfolio/case.html?project=aes) | Integrated a Verilog AES-GCM core with AXI DMA. All 11 board tests matched the Python reference. | [Code](https://github.com/Krnroyy/fpga-aes128-gcm-image-encryption) |
| [AXI4-Lite timer](https://krnroyy.github.io/responsive-personal-portfolio/case.html?project=timer) | Verified register writes, interrupts and recovery when reset interrupted a write. | [Code](https://github.com/Krnroyy/axi-lite-timer) |
| [CMOS full adder](https://krnroyy.github.io/responsive-personal-portfolio/case.html?project=cmos) | Simulated all eight input states in Spectre and measured delay across output loads. | [Code](https://github.com/Krnroyy/cadence-cmos-full-adder) |

## Using the site

- Drag the chip or use the arrow keys to rotate it. Pause the motion with the on-screen control.
- Filter the 3D cards by discipline or switch to list view. Open a project to see its results, limitations and supporting files.
- Choose light or dark mode. The preference stays in your browser.
- Use the keyboard to navigate the image viewer and Escape to close it. Reduced-motion preferences are supported.

## Run locally

The site uses HTML, CSS and JavaScript with no build step. From the repository root, start a local server with Python 3.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). On Linux or macOS use `python3` in place of `py`. The image encryption lab requires HTTPS or localhost.

## Source guide

| Files | Purpose |
| --- | --- |
| `index.html`, `case.html`, `site.js` | Homepage, case study template and project narratives |
| `navigation.js`, `script.js` | Theme, menu, filters and image viewer |
| `depth.js`, `edge-repair.js`, `orbit-display.js` | Chip animation and 3D project cards |
| `refine.js`, `refine.css` | Layout explorer and visual refinements |
| `assets/` | Resume, board photos, plots, fonts and local dependencies |
| [Browser lab notes](docs/portfolio-labs.md) | Model scope, limitations and regression commands |

GitHub Pages publishes the site from the repository root. The engineering evidence belongs to the linked design repositories. Changes to this website do not rerun hardware verification.
