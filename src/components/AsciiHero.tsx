'use client'

import { useEffect, useRef } from 'react'

/**
 * MASKED HELP — ASCII hero portrait. Canvas-drawn, code only.
 *
 * Load-in (~3.4s): stray glyphs -> crosshair of chunky glyphs + scan line -> grid sharpens
 * in steps until the fine portrait locks in.
 *
 * Hover: the portrait goes haywire. Horizontal slices tear sideways with a cyan ghost,
 * a hole of noise glyphs follows the cursor, random cells flicker, and the canvas shakes.
 * Move away and it settles back to the clean portrait.
 *
 * Drop it in the hero:  <AsciiHero />
 */
const ART = String.raw`                                                                              +*                   *+                                                                                                   
                                                                               #@@@%#+-       -*%* %@     *                                                                                             
                                                                                  #@@@@@@@@@@@@@@* -      @+                                                                                            
                                                                                     +#%%@@@%%*:-#%# +%%* =        +#%@@%#-                                                                             
                                                                                               *%%%%+  *%- +%@%+   *@%+*%%%#+                                                                           
                                                                   +*-                      -               -*#=    *@@%-   -        -#%*=                                                              
                                                                    #@@*                                              =##-             +#@@#                                                            
                                                                     =#%%*   -=-                                        *+                +@@%-                                                         
                                                                =*       =####+                                                             +@@#                                                        
                                                                 *=                                                                           #@@-   ==                                                 
                                                     +#%@%+                                                                                    +@@%- =@@*++=                                            
                                                       =*-                                                                                       +@@+ -%@@@@@@@@%#+                                     
                                                    +%@@%*+                                                                                        *@#  -*#%@@@@@%+                                     
                                                 +%@@@@%*                                 --  -=-                                                   -%#                                                 
                                          -+#%%@@@@@%+                                                                                               -##                                                
                                   +#@@@@@@@@@@@@%=                                                  -                                                 **-                                              
                                        =#@@@%#                                                      :                                                  ++                                              
                                    -#@@@@#-                                                        --                                                   -                                              
                                 =%@@@@#-                                                           -                                                                                                   
                            =%@@@@@@#=                                                             -          -                                                 #                                       
                    -#%%@@@@@@@%*                                =-                                -          -                                                 =%-                                     
               +%%@@@%%#*+-   =*         +%%#++               -=+-                                      -     -:                                                 =#+                                    
                -##%%%%%@@@@@@@%        -+ #%%-  -            -                                    - :  -      =                                                   ##+                                  
                  =*%%%%%%##*-            =+-   -                                                              -                                                    =**=                                
                           =#%@@%#+           --   --                                                :                   --                                           -*#*-                             
                       =#%#%#-                  :-:  -                                                  -                 -                                             -+*++-                          
                             -*%%%=#           --  -           -                                      - -                  -                                            -**+ *=-:                       
                         *@@@@@+  %%        -*-                =                                      --                    -                                    -@-       *#%%%#+                      
                   *%%%%%%#+-   -@@=       *#+                 -                                       --                                    =              =%%@@@@=          +*##%%#**=                
                               +@@-      =*+--##=                                                                                            --               -#@@%%+-     =   +*#*                     
                              *@@                                                                                                             -    :---          =*#%%=   =**  == +#*=                  
                             +@%                                                                                                               --      -----     =#*=     **+#  -*###**=                
                            *@%:     -                                                                                                           --                       -#*+*+    ++##*-              
                          -*@*     --                              *#%@@@@@@@@@%#*                             ##%%@@@@%%##                                +#%##+=          +##*#*+     --              
                         =#%=    -: --               -    ::     #@@@@@@@@@@@@@@@@@%*                      *%@@@@@@@@@@@@@@@%#                          --     =*+           *+#%#%+-                   
                       *%#+     -  -        -             --  *%@@@@%#         #%@@@@%*                  *%@@@@%%#      ##%@@@@%*                                       =+  ==#####%%#*=-               
                    *@@#*-                - -=%     -        #@@@@%               #@@@@*                #@@@@#              %@@@@#                   -         *#-      *+  -**-                        
                ###%%*                   =#@@#=    :-   :    @@@@#     #%%%%%#     *@@@@               #@@@%      ######     #@@@@#                  --                 #*     +=                       
                          +#%         +%@@@*+#%@=  -   -:   %@@@%    #@@@@@@@@@#     @@@%              @@@%     #@@@@@@@@%    *@@@@                                     **                              
                          @@*      *#%@%#@@@@@@+  -  --     @@@@     @@@@@@@@@@@     %@@@             %@@@     %@@@@@@@@@@%     @@@%                                    -%=                             
                         *#-         +%%@%%#=       --      @@@@     @@@@@@@@@@@     %@@@             %@@@     %@@@@@@@@@@%     @@@%                                     %#                             
                         %*           -:  *#+       -       @@@@*    @@@@@@@@@@@     @@@@             #@@@     %@@@@@@@@@@#     @@@#                                     =#=                            
                        -+               #%*                #@@@@     %@@@@@@@#     #@@@#              @@@%     %@@@@@@@@%    *@@@@                                       #@+                           
                             =*         -#@@@%%+             %@@@@*                %@@@%               #@@@%      *#####     #@@@@*                 -                     -%%#                          
                             -*            ++                 #@@@@%#           #%@@@@#                 *@@@@%#            #%@@@@*                  -                      ##+#-                        
                              * *         --                    *@@@@@%%#####%%@@@@@%                     %@@@@@%#      #%@@@@@#                     -                      #* #+                       
                                *%                                #%@@@@@@@@@@@@@@#*                       *%%@@@@@@@@@@@@@@%#                        -   -                  #- *+                      
                                 %+                                   ##%%%%%##                                ##%%@@@@%%##                             -  --             += -%  :+=                    
                                 *@                                                                                                                     --  -             -*+ =#-   --                  
                                 -@                                                                                                                   -   -            -*= =## =%-                      
                                  %- +                                                                                                                --                -#+  =%+=#                      
                                 @@  *-                                                                                                                :            *:*= :**   #%*#+                    
                                -@@  *-                                                                                                                         = + *#=#=  =+=:  ++*+-                  
                                %@* +#                          =@@@@@@@@# #@@@@@@@@- %@@@@@@@@%%@@@@@  =@@@@@@@%%        %%@@@@@%%@@@@@#-                      # %  +#*#+          -==                 
                               +@@  *+                            #@@@@      @@@@%      @@@@@      @@#    %@@@@*           +@@@@%    @@@@@           -         =* %    *%#+-                            
                              =@@* *- +-          -               @@@@#     +@@@@      #@@@@#  =%  #@=    @@@@@            @@@@@-   *@@@@@          --         %= %     -*#%%#                          
                             %@@+-*= %@-         -               *@@@@      @@@@%      @@@@@ +#@@        *@@@@%            @@@@+   =@@@@@+          -         =# +*          -*++-                      
                           +@@%- = *@@%                          @@@@@@%@%%@@@@@=     +@@@@@@@@@*        @@@@@-           #@@@@%%@@@@%%-           --         *- #=                                     
                         #%@%=    #@@#-+                        =@@@@-     %@@@@      @@@@@-  %@   #    -@@@@+      #*    @@@@#                               +  %                                      
                         +      -%@% -@@-            -          %@@@@      @@@@#      @@@@+       @@    %@@@@      #@#   +@@@@                             = -  *+                                      
                               -##- -#%+   #         :          @@@@#     *@@@@      #@@@@     +%@@%    @@@@%    #@@@    @@@@%                            +#   -%                                       
                                   =**    -@*                #@%@@@@@%  %@@@@@@@%  %@@@@@@%%@@@@@@@   @@@@@@%@@@@@@@#  %@@@@@@@#                         ##-   %=                                       
                                          -@%                                                                                                          -*+   -#+                                        
                                           %@-                                                                                                        =*=    *=                                         
                                           #@*                                                                                                       -=-   =#=                                          
                                            @@                                                                                                    :=#-   -==                                            
                                            *@*  +*                                                                                                *+                                                   
                                             +%  +@*                                                                                              #+                                                    
                                              #=  @@=                                                                                            ##                                                     
                                               +  -@%    ==                                                                                     +#=                                                     
                                                   :##   #@=                                                                                 *= #                                                       
                                                     *+- %@*                                                                =+               %  #                                                       
                                                         #@-                                                                %#               # =*                                                       
                                                      #@#=%                                                               :@@:            += @ =*                                                       
                                                    #@@@*=*-#-                                                            %@%            +@@=*@ #                                                       
                                                =%@@@@*%   #@-                                                           =@@=             @@@%@@@%*-                                                    
                                            *#@@@@@%@@@%   %*                                                            %@@               %@@@@@@@@@@@%%*-                                             
                                         *%@@@@@*#@@@#    ==                                                             @@#                %@@@@@@@@@@@@@@@@@%*-                                       
                                   --#@@@@@@@@+@@@ %%                                                                   +@@=                @*@ @+@@@@@@%%@@@@@@@@@@@%%*=                               
                              -+*#*@#@@@*%@ @@ @@@ @@                                                                   #@@                 @ % @ ++# %*+@=@=++%%%@@@@@@@#****+-                        
                         -#%%#@#*%%#**+  %@ @@ @@%%@@                                                                   %@*                 @ % #   + #*-@            =##++*#*#@#@@%*                   
                      +%@@@@%#+**#       @#=%@ @% @@@                                                                   %@-                 @+% #     #*+%                 -%%=+*@@@@@@%+               
                 -+%@@@@@@@@%**          @**+@ @* %%@                                                                   %@                  @== %     #*               +%**%@%#@##%#@@@@@@%+            
              *%@@@@@%%@@%+              % * @ @* *##                                                                   #*                  %   @     #+                      +%#@@@@@@@@@@@@#          
          -#@@@@@@@@@@%+                 + - # @- *@+                                                                   #*                     *%     #                           +@@@@@@@@@@@@@=       
       +@@@@@@*@@%+-                         - @  =*                                                                    **                     %+     #                              +%@@@@@@@*@@#+     
     +@@@@%*@@@%                               %   =                                                                    =*                            #                                +@@@@@@@ +@@=    
   *@@@@%%@@@*         =     +                 %                                                                         -                            #       %%@%%+#                   +@@@@@@* =@#    
 -%@@#+@@@@%           *     *                 *                                                                                                      %          %% %@%#                 @@@@@@* +@#    
 %@@++@@@@#            *     *                 *                                                                                                      @            ##@ ##                @@@@@@  @@-    
=@@= *@@@@             *     *                 =                                                                                                      @              @@%#               *@@@@@- *@%     
+@#   @@@*#            #     *                                                                                                                                       %##@              +#@@@@% -@@=     
-%#   %@@ @ +%#        #     *                                                                                                                                       #@ #+          #*#+#@@@% -@@+      
 -*=  @@@=@   #%       #     *                                                                                                                                      @%#@@         #%#%##=@@# #@@+       
     @%@#@             * *   *                                                                                                                                     @@@@@         +@%@ #%%%  #@%         
    @@%*%              * *=  +                                                                                                                                   % @=@=@      +@%+@+@ #*   *%+          
  =@@#@#%@  #*         * **   *                                                                                                              -                 +@@@@#@ #    *%@@=%@#@+*  -#%=           
 *@@@@#@@#  @#+%#      -  -   *                                                                                                                               %@@%@ @@   =*@+@@@*@@#=   +#*             
 @@@@#%@@+% @%%##%=#          %                                                                                                       +          #          #@@@@%@ +   %#@@ @@%##     ++               
 @@@@@#   ##@@%@##=#%#-       *                                                                                                    -  *          #        #@@@@@@%#  #@@@@@@@@%+                        
 #@@@@+     *@*@%+##@*%##     =                                                                                                    *  *          @      +@@@@@@@%  -%@@*@ @#%       =#%%%%%*            
  #@@@@@#    =%%@%@#@#*@@%@#=                             =                                                                        *  *     *  - @     @@@@@@@@# %@@@@@#@ #       +%%@@@@@@@%           
   =@@@@@@@#    -%@#@@*@@@@@@@%+                          *      +                                                                 *  #     *  * @   %@@@@@@@%#@@@@@%@@+         @@@@@@@@@%@@@#         
    %@@@@@@%@#+    ##%%@@@@@@@@@@@+                       *      +                                                                -*  @     @  % * #@@@@@@@%%@@@@@@@+              @ #@# @@@@@@@#       
     %@@#@@@@%@%+      =@@@@@@@@@@@@%+               += + #      +=                                                               %-  @     %     @@@@@@@%@@@@@@@#                 @ #%# %#@@@*%@@      
      #@@@*#@@@#@@%#     +%@@@@@@@@@@@@@#            *# % @       *                                                               @  =@     %  #%@@@@@@@@@@@@@%+                   @ ### % @@@@@%%@*    
     -#@@@@  +%@@#*@@*+       %@@@@@@@@@@@@++        +* @ @       %                                                               %  *%  *   *#@%@@@@@@@@@@%+                      % #*# @ % @@@@@#*-   
  :#@@@@@#+   #@@@@@%#%%%         %@@@@@@@%@@%%%=       % @ +     @   *                                                           # +*#  =  @@%%@@@@@@@@+        %*                + #+# @ * # #@@@@    
  @@@+      #@@@@@%@*#+ ##+            *#%@@@@@@@@#         # #   @   *                                                         + @ %**  +@%@#@%@@@@@#        %@@@@@                 # % @ + @   #@@@#  
  @%       @@% @ @ %%   ##%%               +%@@@#%%@%#*+      %   @   %                                                         * @ @    @@@%@#@@@#        +@@@@@*@%                   @ #   @     @@@* 
 %@*    #@@%@  @ @  %      +%%%#               - %%%%@@@@+%=      @ * @                                                         @ @   *%@@*@#@+*        %@@@@@@++%@%                   @ *   %      %@@*`

const RAMP = ' .:-=+*#%@'
const LINES = ART.split('\n')
const ROWS = LINES.length
const COLS = LINES[0].length

const SRC: number[][] = LINES.map(l =>
  Array.from({ length: COLS }, (_, c) => {
    const i = RAMP.indexOf(l[c] ?? ' ')
    return i < 0 ? 0 : i / (RAMP.length - 1)
  })
)

const NOISE = '$@B8&%#WM0QOZoxzvunrjft/|()1{}[]?-_+~<>i!lI;:,'
const COARSE = ['.', ':', '-', '=', 'i', 'v', 'x', 'z', 'o', 'Y', '0', 'B', '8', '$', '@']
const FONT = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace"
const RED = '#e63329'
const SOFT = '#ff9a90'
const CYAN = '#00d4ff'
const CHAOS_COLORS = ['#ffffff', SOFT, CYAN, RED, SOFT]

const DELAY = 250
const DURATION = 3400
// [start ms, block size in source cells] — resolution sharpens in steps
const STEPS: [number, number][] = [[0, 12], [1250, 8], [1650, 5], [2050, 3], [2450, 2], [2800, 1]]

const stepFor = (t: number) => {
  let s = STEPS[0]
  for (const st of STEPS) if (t >= st[0]) s = st
  return s
}

const hash = (a: number, b: number, c: number) => {
  let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 1442695041)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

const rnd = () => Math.random()
const noiseChar = () => NOISE[(rnd() * NOISE.length) | 0]

const gridCache = new Map<number, number[][]>()
function gridFor(k: number): number[][] {
  if (k === 1) return SRC
  const hit = gridCache.get(k)
  if (hit) return hit
  const g: number[][] = []
  for (let by = 0; by < Math.ceil(ROWS / k); by++) {
    const row: number[] = []
    for (let bx = 0; bx < Math.ceil(COLS / k); bx++) {
      let sum = 0, max = 0, n = 0
      for (let y = by * k; y < Math.min(ROWS, by * k + k); y++)
        for (let x = bx * k; x < Math.min(COLS, bx * k + k); x++) {
          const v = SRC[y][x]
          sum += v; n++
          if (v > max) max = v
        }
      row.push(Math.min(1, (0.4 * (sum / n) + 0.6 * max) * 1.15))
    }
    g.push(row)
  }
  gridCache.set(k, g)
  return g
}

export default function AsciiHero() {
  const wrap = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrapEl = wrap.current
    const canvas = cv.current
    if (!wrapEl || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let hoverRaf = 0
    let startTs = 0
    let done = reduce
    let lastT = reduce ? DURATION : 0
    let cw = 1, ch = 2, dpr = 1

    // pre-rendered clean portrait (red) + cyan ghost copy, at full device resolution
    let base: HTMLCanvasElement | null = null
    let tint: HTMLCanvasElement | null = null

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 3)
      const w = wrapEl.clientWidth
      cw = w / COLS
      ch = cw * 2
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(ch * ROWS * dpr)
      canvas.style.height = `${ch * ROWS}px`
      base = null
      tint = null
    }

    const buildBases = () => {
      const mk = () => {
        const c = document.createElement('canvas')
        c.width = canvas.width
        c.height = canvas.height
        return c
      }
      base = mk()
      const g = base.getContext('2d')
      if (g) {
        g.setTransform(dpr, 0, 0, dpr, 0, 0)
        g.textAlign = 'center'
        g.textBaseline = 'middle'
        g.font = `${cw / 0.6}px ${FONT}`
        g.fillStyle = RED
        for (let by = 0; by < ROWS; by++)
          for (let bx = 0; bx < COLS; bx++) {
            const c = LINES[by][bx]
            if (!c || c === ' ') continue
            g.globalAlpha = 0.35 + 0.65 * SRC[by][bx]
            g.fillText(c, bx * cw + cw / 2, by * ch + ch / 2)
          }
        g.globalAlpha = 1
      }
      tint = mk()
      const t = tint.getContext('2d')
      if (t) {
        t.drawImage(base, 0, 0)
        t.globalCompositeOperation = 'source-in'
        t.fillStyle = CYAN
        t.fillRect(0, 0, tint.width, tint.height)
      }
    }

    // ───────────── load-in animation ─────────────
    const draw = (t: number) => {
      const w = cw * COLS
      const h = ch * ROWS
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      if (t >= DURATION) {
        if (!base) buildBases()
        if (base) ctx.drawImage(base, 0, 0, w, h)
        return
      }

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const [stepStart, k] = stepFor(t)
      const grid = gridFor(k)
      const bw = k * cw
      const bh = k * ch
      ctx.font = `${bw / 0.6}px ${FONT}`
      const tick = Math.floor(t / 70)

      for (let by = 0; by < grid.length; by++) {
        const rowG = grid[by]
        const ny = (by * k + k / 2 - ROWS / 2) / (ROWS / 2)
        for (let bx = 0; bx < rowG.length; bx++) {
          const v = rowG[bx]
          const hs = hash(bx, by, k)
          const px = bx * bw + bw / 2
          const py = by * bh + bh / 2

          const nx = (bx * k + k / 2 - COLS / 2) / (COLS / 2)
          const d = Math.hypot(nx, ny)
          const dCross = Math.min(
            Math.abs(ny) < 0.06 ? 0.1 + Math.abs(nx) * 0.55 : 9,
            Math.abs(nx) < 0.05 ? 0.1 + Math.abs(ny) * 0.55 : 9
          )
          const revealAt = 300 + 1300 * Math.min(d + 0.2, dCross) + hs * 160
          const age = t - revealAt

          if (age < 0) {
            // stage 1: a few stray glyphs near the centre
            if (hs < 0.012 && t > 120 && d < 0.5) {
              ctx.globalAlpha = 0.9
              ctx.fillStyle = SOFT
              ctx.fillText(NOISE[Math.floor(hs * 9973) % NOISE.length], px, py)
            }
            continue
          }

          const scramble = age < 280 || t - stepStart < 140 + hs * 300
          if (scramble) {
            if (v < 0.04 && hs > 0.1) continue
            ctx.globalAlpha = 0.95
            ctx.fillStyle = SOFT
            ctx.fillText(NOISE[Math.floor(hs * 9973 + tick * 7919) % NOISE.length], px, py)
          } else {
            if (v < 0.04) continue
            const idx = Math.max(0, Math.min(COARSE.length - 1, Math.round(v * (COARSE.length - 1) + (hs - 0.5) * 2)))
            const g = k === 1 ? LINES[by][bx] : COARSE[idx]
            if (!g || g === ' ') continue
            ctx.globalAlpha = 0.35 + 0.65 * v
            ctx.fillStyle = RED
            ctx.fillText(g, px, py)
          }
        }
      }

      // scan line sweeping down the portrait
      if (t > 650 && t < 2800) {
        const y = ((t - 650) / 2150) * h
        ctx.globalAlpha = 1
        ctx.fillStyle = 'rgba(255,120,110,0.12)'
        ctx.fillRect(0, y - 10, w, 12)
        ctx.fillStyle = 'rgba(255,140,130,0.6)'
        ctx.fillRect(0, y, w, 1.5)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      if (!startTs) startTs = now
      const t = now - startTs - DELAY
      lastT = Math.max(t, 0)
      if (t >= DURATION) {
        done = true
        draw(DURATION)
        return
      }
      draw(lastT)
      raf = requestAnimationFrame(loop)
    }

    // ───────────── hover: goes crazy ─────────────
    let hovering = false
    let energy = 0
    let lastNow = 0
    let stripT = 0
    let strips: number[] = []
    const ptr = { x: -999, y: -999 }

    const setPtr = (e: PointerEvent) => {
      const r = wrapEl.getBoundingClientRect()
      ptr.x = (e.clientX - r.left) * ((cw * COLS) / r.width)
      ptr.y = (e.clientY - r.top) * ((ch * ROWS) / r.height)
    }

    const renderCrazy = (now: number) => {
      if (!base || !tint) buildBases()
      if (!base || !tint) return
      const w = cw * COLS
      const h = ch * ROWS
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, w, h)

      // re-roll the tear pattern + shake ~14x per second
      if (now - stripT > 70) {
        stripT = now
        strips = []
        let y = 0
        while (y < h) {
          const sh = 4 + rnd() * 26
          const torn = rnd() < 0.3 * energy
          strips.push(y, sh, torn ? (rnd() - 0.5) * 70 * energy : 0)
          y += sh
        }
        canvas.style.transform =
          `translate(${((rnd() - 0.5) * 7 * energy).toFixed(1)}px, ${((rnd() - 0.5) * 5 * energy).toFixed(1)}px) skewX(${((rnd() - 0.5) * 3 * energy).toFixed(2)}deg)`
      }

      // 1. sliced portrait with cyan ghost on torn strips
      for (let i = 0; i < strips.length; i += 3) {
        const y = strips[i]
        const sh = Math.min(strips[i + 1], h - y)
        const dx = strips[i + 2]
        const sy = Math.round(y * dpr)
        const shp = Math.min(Math.round(sh * dpr), canvas.height - sy)
        if (shp <= 0) continue
        if (dx !== 0) {
          ctx.globalAlpha = 0.8
          ctx.drawImage(tint, 0, sy, canvas.width, shp, -dx * 0.7, y, w, sh)
        }
        ctx.globalAlpha = 1
        ctx.drawImage(base, 0, sy, canvas.width, shp, dx, y, w, sh)
      }
      ctx.globalAlpha = 1

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // 2. random flicker across the whole figure
      ctx.font = `${(cw / 0.6) * 1.1}px ${FONT}`
      const n = Math.floor(160 * energy)
      for (let i = 0; i < n; i++) {
        const bx = (rnd() * COLS) | 0
        const by = (rnd() * ROWS) | 0
        if (SRC[by][bx] < 0.1) continue
        ctx.clearRect(bx * cw, by * ch, cw, ch)
        ctx.fillStyle = rnd() < 0.4 ? CYAN : SOFT
        ctx.fillText(noiseChar(), bx * cw + cw / 2, by * ch + ch / 2)
      }

      // 3. a hole of noise glyphs that follows the cursor
      if (hovering && ptr.x > -100) {
        const R = (w * 0.17) * (0.6 + 0.5 * energy)
        const grad = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, R)
        grad.addColorStop(0, 'rgba(0,0,0,0.92)')
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(ptr.x, ptr.y, R, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalCompositeOperation = 'source-over'

        ctx.font = `${(cw / 0.6) * 1.7}px ${FONT}`
        const bx0 = Math.max(0, Math.floor((ptr.x - R) / cw))
        const bx1 = Math.min(COLS - 1, Math.ceil((ptr.x + R) / cw))
        const by0 = Math.max(0, Math.floor((ptr.y - R) / ch))
        const by1 = Math.min(ROWS - 1, Math.ceil((ptr.y + R) / ch))
        for (let by = by0; by <= by1; by += 1) {
          for (let bx = bx0; bx <= bx1; bx += 1) {
            const cx = bx * cw + cw / 2
            const cy = by * ch + ch / 2
            const dist = Math.hypot(cx - ptr.x, cy - ptr.y)
            if (dist > R) continue
            const p = 1 - dist / R
            if (rnd() > (0.1 + 0.55 * p) * energy) continue
            if (SRC[by][bx] < 0.05 && rnd() > 0.25) continue
            ctx.fillStyle = CHAOS_COLORS[(rnd() * CHAOS_COLORS.length) | 0]
            ctx.fillText(noiseChar(), cx + (rnd() - 0.5) * cw * 2, cy + (rnd() - 0.5) * ch)
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const hoverFrame = (now: number) => {
      const dt = lastNow ? Math.min(now - lastNow, 50) : 16
      lastNow = now
      const target = hovering ? 1 : 0
      energy += (target - energy) * (1 - Math.exp(-dt / (hovering ? 90 : 160)))
      if (!hovering && energy < 0.02) {
        energy = 0
        lastNow = 0
        hoverRaf = 0
        canvas.style.transform = ''
        draw(DURATION)
        return
      }
      renderCrazy(now)
      hoverRaf = requestAnimationFrame(hoverFrame)
    }

    const startHover = () => {
      if (!hoverRaf) {
        lastNow = 0
        hoverRaf = requestAnimationFrame(hoverFrame)
      }
    }
    const onMove = (e: PointerEvent) => {
      if (!done || reduce) return
      setPtr(e)
      hovering = true
      startHover()
    }
    const onLeave = () => {
      hovering = false
      ptr.x = -999
    }

    size()
    if (reduce) draw(DURATION)
    else raf = requestAnimationFrame(loop)

    wrapEl.addEventListener('pointerenter', onMove)
    wrapEl.addEventListener('pointermove', onMove)
    wrapEl.addEventListener('pointerleave', onLeave)
    wrapEl.addEventListener('pointercancel', onLeave)

    const ro = new ResizeObserver(() => {
      size()
      if (!hoverRaf) draw(done ? DURATION : lastT)
    })
    ro.observe(wrapEl)

    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(hoverRaf)
      ro.disconnect()
      wrapEl.removeEventListener('pointerenter', onMove)
      wrapEl.removeEventListener('pointermove', onMove)
      wrapEl.removeEventListener('pointerleave', onLeave)
      wrapEl.removeEventListener('pointercancel', onLeave)
    }
  }, [])

  return (
    <>
      <style>{`
        .ascii-hero {
          width: 100%;
          /* as tall as the viewport allows, never wider than 840px */
          max-width: clamp(300px, calc((100svh - 130px) / 1.11), 840px);
          cursor: crosshair;
          touch-action: pan-y;
          user-select: none;
        }
        .ascii-hero canvas {
          display: block;
          width: 100%;
          filter: drop-shadow(0 0 6px rgba(230,51,41,0.5)) drop-shadow(0 0 22px rgba(230,51,41,0.25));
          will-change: transform;
        }
      `}</style>
      <div
        ref={wrap}
        className="ascii-hero"
        role="img"
        aria-label="Hooded figure with a blank face and target-ring eyes, the word HELP across it"
      >
        <canvas ref={cv} aria-hidden="true" />
      </div>
    </>
  )
}