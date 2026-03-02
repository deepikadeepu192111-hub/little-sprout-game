import { playClick, playCorrect, playWrong } from '../utils/audio';

interface Tube {
    colors: string[];
    capacity: number;
}

interface Level {
    id: number;
    name: string;
    tubes: Tube[];
    moves: number;
    difficulty: 'easy' | 'medium' | 'hard';
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];

function generateLevel(levelId: number): Level {
    const difficulty = levelId <= 15 ? 'easy' : levelId <= 35 ? 'medium' : 'hard';
    const tubeCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : 6;
    const capacity = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 5 : 6;
    
    const tubes: Tube[] = [];
    const colorCount = Math.min(3 + Math.floor(levelId / 10), 6);
    const usedColors = COLORS.slice(0, colorCount);
    
    // Create empty tubes
    for (let i = 0; i < tubeCount; i++) {
        tubes.push({ colors: [], capacity });
    }
    
    // Fill tubes with colors (leave 2 empty tubes for movement)
    const fillTubes = tubeCount - 2;
    const colorsPerTube = Math.floor((fillTubes * capacity) / colorCount);
    
    let colorIndex = 0;
    for (let tube = 0; tube < fillTubes; tube++) {
        const tubeColors: string[] = [];
        for (let i = 0; i < capacity; i++) {
            tubeColors.push(usedColors[colorIndex % colorCount]);
            colorIndex++;
        }
        // Shuffle the colors in the tube
        for (let i = tubeColors.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tubeColors[i], tubeColors[j]] = [tubeColors[j], tubeColors[i]];
        }
        tubes[tube].colors = tubeColors;
    }
    
    // Ensure puzzle is solvable by making some tubes already sorted
    if (levelId <= 5) {
        // For early levels, make one tube already complete
        const firstColor = usedColors[0];
        tubes[0].colors = Array(capacity).fill(firstColor);
    }
    
    return {
        id: levelId,
        name: `Level ${levelId}`,
        tubes,
        moves: 0,
        difficulty
    };
}

let currentLevel: Level | null = null;
let selectedTube: number | null = null;
let currentLevelId = 1;
let totalMoves = 0;
let gameComplete = false;

export function renderColorGame(): string {
    setTimeout(() => {
        initializeGame();
        setupEventListeners();
    }, 200);

    return `
    <div style="text-align:center;padding-top:16px; position:relative;">
      <span style="font-size:3rem; animation: float 4s ease-in-out infinite;">🎨</span>
      <h1 style="margin:8px 0 4px;">Color Exchange</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Sort colors into tubes!</p>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <div>
          <h3 style="margin:0;color:var(--primary);">Level ${currentLevelId}</h3>
          <p style="color:var(--text-secondary);font-size:0.8rem;margin:4px 0;">${currentLevelId <= 15 ? 'Easy' : currentLevelId <= 35 ? 'Medium' : 'Hard'}</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.2rem;font-weight:bold;color:var(--primary);">Moves: <span id="moves">0</span></div>
          <div style="font-size:0.8rem;color:var(--text-secondary);">Best: <span id="best">-</span></div>
        </div>
      </div>

      <div id="game-container" style="margin:20px 0;">
        <div id="tubes-container" style="display:flex;justify-content:center;gap:15px;flex-wrap:wrap;max-width:600px;margin:0 auto;">
          <!-- Tubes will be generated here -->
        </div>
      </div>

      <div id="win-message" style="display:none;">
        <div class="card" style="padding:20px;background:linear-gradient(135deg,#d4edda,#c3e6cb);margin-bottom:16px;">
          <h3 style="color:#155724;margin-bottom:8px;">🎉 Level Complete!</h3>
          <p style="margin-bottom:12px;">Great job! You solved it in <span id="final-moves">0</span> moves.</p>
        </div>
      </div>

      <div style="display:flex;gap:8px;justify-content:center;">
        <button id="restart-btn" class="btn btn-outline">
          🔄 Restart Level
        </button>
        <button id="next-level-btn" class="btn btn-primary" style="display:none;">
          ➡️ Next Level
        </button>
        <button id="hint-btn" class="btn btn-outline">
          💡 Hint
        </button>
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;">
      <h4 style="color:var(--text-secondary);margin-bottom:8px;">🎯 How to Play</h4>
      <ul style="font-size:0.9rem;color:#666;padding-left:20px;margin:0;">
        <li>Tap a tube to select it, then tap another to pour</li>
        <li>You can only pour colors on top of matching colors</li>
        <li>Each tube must contain only one color to win</li>
        <li>Empty tubes can help you rearrange colors</li>
      </ul>
    </div>

    <div style="display:flex;gap:8px;margin-top:16px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='play-to-learn'">
        🎮 Play to Learn
      </button>
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Home
      </button>
    </div>

    <style>
      .tube {
        width: 60px;
        background: linear-gradient(to bottom, #f0f0f0, #e0e0e0);
        border: 3px solid #333;
        border-radius: 8px 8px 30px 30px;
        padding: 8px 4px;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
        min-height: 200px;
        display: flex;
        flex-direction: column-reverse;
        align-items: center;
      }
      
      .tube:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
      
      .tube.selected {
        border-color: var(--primary);
        box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.3);
        transform: translateY(-4px);
      }
      
      .tube.hint {
        animation: hintPulse 2s ease-in-out infinite;
      }
      
      @keyframes hintPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      .color-block {
        width: 100%;
        border-radius: 4px;
        margin: 1px 0;
        border: 1px solid rgba(0,0,0,0.1);
        transition: all 0.2s ease;
      }
      
      .tube.complete {
        border-color: #4caf50;
        background: linear-gradient(to bottom, #e8f5e8, #c8e6c9);
      }
      
      .level-progress {
        background: #e0e0e0;
        height: 8px;
        border-radius: 4px;
        margin: 16px 0;
        overflow: hidden;
      }
      
      .level-progress-fill {
        background: var(--primary);
        height: 100%;
        transition: width 0.3s ease;
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
    </style>
  `;
}

function initializeGame() {
    currentLevel = generateLevel(currentLevelId);
    selectedTube = null;
    totalMoves = 0;
    gameComplete = false;
    renderTubes();
    updateUI();
}

function renderTubes() {
    if (!currentLevel) return;
    
    const container = document.getElementById('tubes-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    currentLevel.tubes.forEach((tube, index) => {
        const tubeElement = document.createElement('div');
        tubeElement.className = 'tube';
        tubeElement.dataset.index = index.toString();
        
        if (selectedTube === index) {
            tubeElement.classList.add('selected');
        }
        
        if (isTubeComplete(tube)) {
            tubeElement.classList.add('complete');
        }
        
        // Render color blocks
        tube.colors.forEach(color => {
            const colorBlock = document.createElement('div');
            colorBlock.className = 'color-block';
            colorBlock.style.backgroundColor = color;
            colorBlock.style.height = `${40}px`;
            tubeElement.appendChild(colorBlock);
        });
        
        tubeElement.addEventListener('click', () => handleTubeClick(index));
        container.appendChild(tubeElement);
    });
}

function handleTubeClick(tubeIndex: number) {
    if (gameComplete || !currentLevel) return;
    
    playClick();
    
    if (selectedTube === null) {
        // Select first tube
        if (currentLevel.tubes[tubeIndex].colors.length > 0) {
            selectedTube = tubeIndex;
            renderTubes();
        }
    } else if (selectedTube === tubeIndex) {
        // Deselect if same tube
        selectedTube = null;
        renderTubes();
    } else {
        // Try to pour from selected tube to clicked tube
        if (canPour(selectedTube, tubeIndex)) {
            pourColor(selectedTube, tubeIndex);
            totalMoves++;
            currentLevel.moves = totalMoves;
            
            if (checkWin()) {
                handleWin();
            } else {
                selectedTube = null;
                renderTubes();
                updateUI();
            }
        } else {
            // Invalid move - show feedback
            playWrong();
            const tubes = document.querySelectorAll('.tube');
            tubes[tubeIndex].style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                tubes[tubeIndex].style.animation = '';
            }, 500);
        }
    }
}

function canPour(fromIndex: number, toIndex: number): boolean {
    if (!currentLevel) return false;
    
    const fromTube = currentLevel.tubes[fromIndex];
    const toTube = currentLevel.tubes[toIndex];
    
    // Can't pour into a full tube
    if (toTube.colors.length >= toTube.capacity) return false;
    
    // Can't pour from an empty tube
    if (fromTube.colors.length === 0) return false;
    
    // Can pour into empty tube
    if (toTube.colors.length === 0) return true;
    
    // Can only pour if top colors match
    const fromTopColor = fromTube.colors[fromTube.colors.length - 1];
    const toTopColor = toTube.colors[toTube.colors.length - 1];
    
    return fromTopColor === toTopColor;
}

function pourColor(fromIndex: number, toIndex: number) {
    if (!currentLevel) return;
    
    const fromTube = currentLevel.tubes[fromIndex];
    const toTube = currentLevel.tubes[toIndex];
    
    const color = fromTube.colors.pop()!;
    toTube.colors.push(color);
    
    playCorrect();
}

function isTubeComplete(tube: Tube): boolean {
    if (tube.colors.length === 0) return false;
    if (tube.colors.length !== tube.capacity) return false;
    
    const firstColor = tube.colors[0];
    return tube.colors.every(color => color === firstColor);
}

function checkWin(): boolean {
    if (!currentLevel) return false;
    
    return currentLevel.tubes.every(tube => {
        if (tube.colors.length === 0) return true;
        return isTubeComplete(tube);
    });
}

function handleWin() {
    gameComplete = true;
    playCorrect();
    
    document.getElementById('win-message')!.style.display = 'block';
    document.getElementById('final-moves')!.textContent = totalMoves.toString();
    document.getElementById('next-level-btn')!.style.display = 'inline-block';
    
    // Save best score
    const bestKey = `color_game_level_${currentLevelId}_best`;
    const currentBest = localStorage.getItem(bestKey);
    if (!currentBest || totalMoves < parseInt(currentBest)) {
        localStorage.setItem(bestKey, totalMoves.toString());
    }
}

function updateUI() {
    document.getElementById('moves')!.textContent = totalMoves.toString();
    
    const bestKey = `color_game_level_${currentLevelId}_best`;
    const best = localStorage.getItem(bestKey);
    document.getElementById('best')!.textContent = best || '-';
}

function showHint() {
    if (!currentLevel || gameComplete) return;
    
    playClick();
    
    // Find a valid move and highlight it
    for (let from = 0; from < currentLevel.tubes.length; from++) {
        for (let to = 0; to < currentLevel.tubes.length; to++) {
            if (from !== to && canPour(from, to)) {
                const tubes = document.querySelectorAll('.tube');
                tubes[from].classList.add('hint');
                tubes[to].classList.add('hint');
                
                setTimeout(() => {
                    tubes[from].classList.remove('hint');
                    tubes[to].classList.remove('hint');
                }, 2000);
                
                return;
            }
        }
    }
}

function restartLevel() {
    playClick();
    initializeGame();
}

function nextLevel() {
    playClick();
    if (currentLevelId < 50) {
        currentLevelId++;
        initializeGame();
        document.getElementById('win-message')!.style.display = 'none';
        document.getElementById('next-level-btn')!.style.display = 'none';
    } else {
        // Game complete!
        location.hash = 'play-to-learn';
    }
}

function setupEventListeners() {
    document.getElementById('restart-btn')?.addEventListener('click', restartLevel);
    document.getElementById('next-level-btn')?.addEventListener('click', nextLevel);
    document.getElementById('hint-btn')?.addEventListener('click', showHint);
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);
