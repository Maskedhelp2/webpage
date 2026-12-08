'use client'

import { useEffect, useRef } from 'react'

/**
 * MASKED HELP — ASCII hero portrait with load-in animation.
 * Canvas-drawn, code only. Sequence (~3.4s):
 *   1. sparse glyphs flicker near the centre
 *   2. a crosshair of chunky glyphs fills outward while a scan line sweeps down
 *   3. the grid sharpens in steps (huge cells -> fine cells) and locks onto the portrait
 * Drop it in the hero:  <AsciiHero />
 */
const ART = String.raw`                                                                   ##               **                                                                                    
                                                                   =%@@@%#+= -+*%@@ ##    #                                                                               
                                                                      *%@@@@@@@@@%*   =-  %+                                                                              
                                                                                =#%@@=#%@* +*+    %@@@@%%+                                                                
                                                         +*                   -            -#%+   +%@#-  +       -##+                                                     
                                                          %@%=                                      =##            +@@#                                                   
                                                           *%%*=*#*=                                  *-             +%@%-                                                
                                                      =#-     *#*                                                      -%@#                                               
                                             +###+                                                                       #@@*  #%+                                        
                                              =%%#                                                                         #@% -%@@@@@%%+-                                
                                             #@@*+                                                                          -%%  +%@@@@@@%+                               
                                        =*#@@@@#+:                          --  --                                            #%+     +*#*-                               
                              :   =#%%@@@@@@#                                                                                  -%*                                        
                              +%@@@@@@@@%*-                                          -                                           *=                                       
                                =%@@@#-                                              -                                           -+                                       
                            =#%@@@%*                                                 -                                                                                    
                        *%@@@@@*                                                    -        -                                          #                                 
             *###%%@@@@@@@%*         --               ==-                           -        -                                          =#+                               
             +#%%#=-   =#%%       -#%#%+  -          ==                             ::   -   :-                                           #*                              
              *#%@@@@@@@@%*         *%* --                                               :    =                                           -*#=                            
                        =#%%#+         --   -                                         :               :-                                    =***                          
                    *%%%%%*              --- -                                          -              --                                      +#*+                       
                         +%%%=#         -- -         -                                - -               -                                      ++*+*--                    
                    +#@@@@# -@#       +-             -                                 -                 :              :                =%      =*%#%%%%#*=-             
                +%%%%#-    %@#     =*#* =            :                                  -                               -           -#%@@@%        =***-                  
                          %@*      += :#*                                                                               --             =#%%#%=    +   +#*-                
                         %@+                                                                                              -  :-- ----    +%#     #**-=+##%*+              
                        %@+    :                                                                                           :-                    =%+*+   +###-            
                      -%%-    -:                         *%%@@@@@@@%#*                        ##%%@@@%%#*                          -#%%#+=        +#***+-   --            
                      ##   :-:--             -   ::   *%@@@@@%%%%%@@@@@#                   #%@@@@@@@@@@@@@%#                     --    =*+         ##*#%%=                
                  =#%@+    -  -       -=         --  #@@@%#         #%@@@#               #@@@@#*       #%@@@%*                                 *  =+*###*##+=             
              *##%%#+:             :*%%%    -  :    %@@@*    *####    *@@@@             %@@@#             #@@@#               :-       +*-     #   +++-                   
             +#=      -#*        +%@@# +#  -: --:  #@@@    %@@@@@@@#   *@@@#           #@@@    #@@@@@@%    *@@@#                               #                          
                      %@-     *%@@%@@@@@#  - --    @@@    #@@@@@@@@@    %@@@           @@@*   %@@@@@@@@@    %@@%                               **                         
                      %-       +%%%%%*      --     @@@    #@@@@@@@@@    %@@@           @@@    %@@@@@@@@@    %@@%                               -@                         
                     *+         -  ###             @@@#   *@@@@@@@@%    @@@%           @@@#   #@@@@@@@@@    @@@%                                +@-                       
                     -   +:       -%@@%++           @@@#    #%%%%%#    %@@@            *@@@*    #%@@@@#    #@@@*                                 %%=                      
                         #           **#:           *@@@%*           *%@@@*             #@@@#             %@@@#              -                   =##-                     
                         * +        -                *%@@@@%######%%@@@@#                #@@@@%##     ##@@@@%*                --                  #***-                   
                           *%                           #%@@@@@@@@@@@%#                    *%@@@@@@@@@@@@@%*                   -   -               # +*=                  
                            %*                             *######**                          ###%%%%%###                        - :--           * *#  ==                 
                            *@                                                                                                    --           - =#-*#   --               
                             @-=                                                                                                -             -*+ +#+*#=                  
                            %# +                                                                                                -          + +-:** -####+                 
                           -@@ +-                                                                                                       = =*#+#= =+= -++*+-               
                           %@* *                      =@@@@@@@# %%@@@@@# %@@@@@@@%@@@@#  %@@@@@%%      #%@@@@@%@@@@@#                   # # +#*#         -=               
                          #@@ ++          --            %@@@+    %@@@*    =@@@@     %@    @@@@*          @@@@    @@@@         -        *+ #   *###*                       
                         *@@-+++%-        -             @@@@     @@@@     %@@@= =@#       @@@@          *@@@#   %@@@@         -        %  *      #%%++=                   
                       -%@@ =+ @@-       -             #@@@@@@%%@@@@#     @@@@@@@@       #@@@%          @@@@##%@@@@%=        -        ++ *+                               
                      #@@*   +@@+-                     @@@@     @@@@     %@@@* *@%       @@@@*         *@@@@###*+            -        *  %                                
                     +#    -#@@=%@-          -        %@@@%    #@@@@     @@@@   #- #@    @@@@     %@   @@@@#                       -= - **                                
                          -##- #%+  **       :        @@@@*    @@@@#    #@@@%  =#%@@@   #@@@#:=*%@@#  +@@@@=                      =#+  +%                                 
                              =+    #@              #@%%%%@# #@@@@@@% =@@%%%@%@%%@%@* #@@@@@%@%@@@@  %@%@%%@*                    -#+  -%-                                 
                                    *@+                                                                                         =*=  =*                                   
                                     @%                                                                                        =+   *#-                                   
                                     *@                                                                                     :+*   -==                                     
                                      @*  #-                                                                                 *                                            
                                      =%  @@-                                                                               #+                                            
                                       *+ +@%                                                                              **                                             
                                           -@-   %                                                                      = -*:                                             
                                            +%+  @+                                                                     # **                                              
                                              -  @=                                                      +@-            # #                                               
                                             -@@ #                                                      #@#          %# %-#-                                              
                                           =%@@# ++%-                                                  *@@-         +@@+%***                                              
                                       =%@@@@@@%  #%                                                  -@@%           %@@@@@@@%%*-                                         
                                   =#@@@@@@@@@%  =+-                                                  *@@+             @@@@@@@@@@@@@%#+                                   
                               =#%@@@@%*@+% @                                                         #@@              @@@@@@@@@@@@@@@@@@@@%*=                            
                          +*#*@@@@%%%@% @ @ @                                                         @@*              @#*%%+## @+@@++%@@@@@@@@@#*++--                    
                      #%*@%*%%#*+  %@@# @ @ @                                                         @@               @% #=  + @-@          =##+**#%%@@%*                
                 *%@@@@@*#*+*      %#@@ @ @ @                                                         @#               @% #     %+%           +#*%%%%%%@@@@@@*-           
             =%@@@@@%@%%+          %-*@ @ # @                                                         %+               @  %     %                ##%@#%@@%%@@@@@+         
         =%@@@@@@@@%++             + +* %  *%                                                         #                   @     #                     *@@@@@@@@@@@#       
       #@@@@%@@@+=                    = %  =*                                                         *                   @     #                        +%@@@@@@@@@*     
    #@@@@@@@@#                          %   +                                                         *-                        #     # ##                 +@@@@@@-#@@    
  +@@@#%@@@+        +    +              %                                                                                       #     #%#@%##                @@@@@*  @-   
 %@@%#@@@#          *    *              +                                                                                       @        *#%@%%              @@@@@+ *@    
#@@++@@@%           *    *              +                                                                                       @         ##@###            =@@@@@ =@%    
%@- =@@@%          =*    *                                                                                                      #           #%%@           +#@@@@% @@+    
*@   @@@@ +%#      =#    *                                                                                                                  %@ %+        *+##@@@%:@@#     
 **  @@@%   ##      #    *                                                                                                                 @%#@%        %#*##@@# %@+      
    @%%%#           **   *                                                                                                                #%@%@      #+@@@+#@%  #%        
  -@@@*+#           ***  +                                                                                              -               #@% @ %    *@@-@%@#== -%*-        
 #@@@#@@% @# #      +=+  *                                                                                                            #@@@@%@    %%@@%*@@%  =##+          
#@@@@@@@* @%%#%%         %                                                                                        +        +         %@@@+@%   %+@%@@#+%   -*-            
%@@@@# +##@@%%#%%##      *                                                                                     :  *        *       %@@@@@%# #@%@#@#@%                     
 %@@@#    *%%%%##%@%##   =                                                                                     +  *    =   %     #@@@@@@% #%@@*@%%#      +%@@@@%-         
  #@@@@%    +#@%#%@@%*@%=                        +                                                             +  *    * + @    @@@@@@@ #@@@@@%%      +#@@@@@%@@@=        
   *@@@@@%#   ##%%@@%@@@@@@#                     *     +                                                       +  %    % % % -%@@@@@@#@@@@@%@#        #%@%@+@@@@@@%-      
    @@@%@%@%@-    %%@@@@@@@@@@%                  #     +                                                       *  @    % #  #@@@@@@%@@@@@@#             % @ #@@@@@@@*     
    =%@@%%@@@@%%#     %@@@@@@@@@@%#          **% %      *                                                      % =@    @  %%@@@@@@@@@@@%                % @ *% @@@@%@%=   
    -#@@@  +%@@*@%+      #%@@@@@@@@@#+       ++@ %      %                                                      # *% *   #%%@@@@@@@@@#                   % % #@ % @@@@#*   
  #@@@@%*   %@@@@@#%%#       #%@@@@@@@@@%#     # % %    @  *                                                   #**# =  @%@%@@@@@@#      #@%             + # #@ * *#@@@%   
 +@@-     %@@@@ %+++#%+           +%@@@@@@%++      + %  @  *                                                + +%%+* #@%@%+@@@@#      #@@@@@               + #@ = %  -@@@+ 
 %@    +%@@+ %@ +%    %%%%+           ###%@@@%%%%    +  @ +@:                                               % *%# *#@%@#@%@%     =%@@@@%%%@                 %*   %   =@@@#
%@*   #@@ @+ #%* #        %%#               +#@%%@=     % %@*                                               @ +#  %%@@@%#       %@@@@%% *@@                 %*   *     #@@`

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
    let startTs = 0
    let done = reduce
    let lastT = reduce ? DURATION : 0
    let cw = 1, ch = 2, dpr = 1

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = wrapEl.clientWidth
      cw = w / COLS
      ch = cw * 2
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(ch * ROWS * dpr)
      canvas.style.height = `${ch * ROWS}px`
    }

    const draw = (t: number) => {
      const final = t >= DURATION
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const [stepStart, k] = final ? [DURATION, 1] : stepFor(t)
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
          const h = hash(bx, by, k)
          const px = bx * bw + bw / 2
          const py = by * bh + bh / 2

          if (final) {
            const c = LINES[by][bx]
            if (!c || c === ' ') continue
            ctx.globalAlpha = 0.35 + 0.65 * v
            ctx.fillStyle = '#e63329'
            ctx.fillText(c, px, py)
            continue
          }

          const nx = (bx * k + k / 2 - COLS / 2) / (COLS / 2)
          const d = Math.hypot(nx, ny)
          const dCross = Math.min(
            Math.abs(ny) < 0.06 ? 0.1 + Math.abs(nx) * 0.55 : 9,
            Math.abs(nx) < 0.05 ? 0.1 + Math.abs(ny) * 0.55 : 9
          )
          const revealAt = 300 + 1300 * Math.min(d + 0.2, dCross) + h * 160
          const age = t - revealAt

          if (age < 0) {
            // stage 1: a few stray glyphs near the centre
            if (h < 0.012 && t > 120 && d < 0.5) {
              ctx.globalAlpha = 0.9
              ctx.fillStyle = '#ff9a90'
              ctx.fillText(NOISE[Math.floor(h * 9973) % NOISE.length], px, py)
            }
            continue
          }

          const scramble = age < 280 || t - stepStart < 140 + h * 300
          if (scramble) {
            if (v < 0.04 && h > 0.1) continue
            ctx.globalAlpha = 0.95
            ctx.fillStyle = '#ff9a90'
            ctx.fillText(NOISE[Math.floor(h * 9973 + tick * 7919) % NOISE.length], px, py)
          } else {
            if (v < 0.04) continue
            const idx = Math.max(0, Math.min(COARSE.length - 1, Math.round(v * (COARSE.length - 1) + (h - 0.5) * 2)))
            const g = k === 1 ? LINES[by][bx] : COARSE[idx]
            if (!g || g === ' ') continue
            ctx.globalAlpha = 0.35 + 0.65 * v
            ctx.fillStyle = '#e63329'
            ctx.fillText(g, px, py)
          }
        }
      }

      // scan line sweeping down the portrait
      if (!final && t > 650 && t < 2800) {
        const y = ((t - 650) / 2150) * ch * ROWS
        ctx.globalAlpha = 1
        ctx.fillStyle = 'rgba(255,120,110,0.12)'
        ctx.fillRect(0, y - 10, cw * COLS, 12)
        ctx.fillStyle = 'rgba(255,140,130,0.6)'
        ctx.fillRect(0, y, cw * COLS, 1.5)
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

    size()
    if (reduce) draw(DURATION)
    else raf = requestAnimationFrame(loop)

    const ro = new ResizeObserver(() => {
      size()
      draw(done ? DURATION : lastT)
    })
    ro.observe(wrapEl)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <>
      <style>{`
        .ascii-hero {
          width: 100%;
          max-width: min(620px, 62svh);
          margin-inline: auto;
          user-select: none;
        }
        .ascii-hero canvas {
          display: block;
          width: 100%;
          filter: drop-shadow(0 0 6px rgba(230,51,41,0.5)) drop-shadow(0 0 22px rgba(230,51,41,0.25));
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