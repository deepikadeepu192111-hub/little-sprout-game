import { playClick, playCorrect, playWrong } from '../utils/audio';

interface GameState {
    currentLevel: number;
    score: number;
    moves: number;
    isComplete: boolean;
}

interface Level {
    id: number;
    name: string;
    description: string;
    gridSize: number;
    targetPattern: number[][];
    playerPattern: number[][];
    hint: string;
}

const levels: Level[] = [
    {
        id: 1,
        name: "Pattern Recognition",
        description: "Learn to identify and recreate simple patterns",
        gridSize: 3,
        targetPattern: [
            [1, 0, 1],
            [0, 1, 0],
            [1, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ],
        hint: "Create an X pattern by clicking the cells"
    },
    {
        id: 2,
        name: "Logical Sequence",
        description: "Think step by step to solve the sequence",
        gridSize: 4,
        targetPattern: [
            [1, 1, 0, 0],
            [1, 1, 0, 0],
            [0, 0, 1, 1],
            [0, 0, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Create a 2x2 block pattern in opposite corners"
    },
    {
        id: 3,
        name: "Complex Problem Solving",
        description: "Apply algorithmic thinking to solve the puzzle",
        gridSize: 4,
        targetPattern: [
            [0, 1, 1, 0],
            [1, 0, 0, 1],
            [1, 0, 0, 1],
            [0, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Create a hollow square pattern - think about symmetry!"
    },
    {
        id: 4,
        name: "Diamond Formation",
        description: "Create a perfect diamond shape",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Start from the center and work outward"
    },
    {
        id: 5,
        name: "Chess Knight",
        description: "Pattern like a knight's movement",
        gridSize: 4,
        targetPattern: [
            [1, 0, 0, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [1, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Think about chess knight moves"
    },
    {
        id: 6,
        name: "Cross Pattern",
        description: "Simple cross in the center",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0],
            [1, 1, 1, 1, 1],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Create a plus sign in the center"
    },
    {
        id: 7,
        name: "Triangle Top",
        description: "Form an upward triangle",
        gridSize: 4,
        targetPattern: [
            [0, 0, 1, 0],
            [0, 1, 1, 1],
            [1, 1, 1, 1],
            [0, 0, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Build from top to bottom"
    },
    {
        id: 8,
        name: "Hourglass",
        description: "Create an hourglass shape",
        gridSize: 5,
        targetPattern: [
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Wide at top and bottom, narrow in middle"
    },
    {
        id: 9,
        name: "Spiral Start",
        description: "Beginning of a spiral pattern",
        gridSize: 4,
        targetPattern: [
            [1, 1, 1, 1],
            [0, 0, 0, 1],
            [0, 1, 1, 1],
            [0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Follow the spiral from outer edge"
    },
    {
        id: 10,
        name: "Checkerboard",
        description: "Classic alternating pattern",
        gridSize: 4,
        targetPattern: [
            [1, 0, 1, 0],
            [0, 1, 0, 1],
            [1, 0, 1, 0],
            [0, 1, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Alternate like a chess board"
    },
    {
        id: 11,
        name: "Frame Border",
        description: "Create a picture frame",
        gridSize: 5,
        targetPattern: [
            [1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1],
            [1, 1, 1, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Fill the outer edges only"
    },
    {
        id: 12,
        name: "Diagonal Lines",
        description: "Create diagonal stripes",
        gridSize: 4,
        targetPattern: [
            [1, 0, 0, 1],
            [0, 1, 1, 0],
            [0, 1, 1, 0],
            [1, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Create X pattern with thick lines"
    },
    {
        id: 13,
        name: "Pyramid",
        description: "Build a pyramid structure",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Wide base, narrow top"
    },
    {
        id: 14,
        name: "Corners Only",
        description: "Activate just the corners",
        gridSize: 4,
        targetPattern: [
            [1, 0, 0, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [1, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Only the four corner cells"
    },
    {
        id: 15,
        name: "T Shape",
        description: "Create a T pattern",
        gridSize: 5,
        targetPattern: [
            [1, 1, 1, 1, 1],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Top bar with center stem"
    },
    {
        id: 16,
        name: "L Shape Right",
        description: "Form an L facing right",
        gridSize: 4,
        targetPattern: [
            [1, 0, 0, 0],
            [1, 0, 0, 0],
            [1, 1, 1, 1],
            [0, 0, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Vertical line with bottom bar"
    },
    {
        id: 17,
        name: "Zigzag Path",
        description: "Create a zigzag pattern",
        gridSize: 5,
        targetPattern: [
            [1, 1, 0, 0, 0],
            [0, 1, 1, 0, 0],
            [0, 0, 1, 1, 0],
            [0, 0, 0, 1, 1],
            [0, 0, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Diagonal path from top-left to bottom-right"
    },
    {
        id: 18,
        name: "Window Pane",
        description: "Like a window with cross",
        gridSize: 3,
        targetPattern: [
            [1, 1, 1],
            [1, 0, 1],
            [1, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ],
        hint: "Frame with empty center"
    },
    {
        id: 19,
        name: "Arrow Up",
        description: "Pointing upward",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Arrow pointing up"
    },
    {
        id: 20,
        name: "Donut Shape",
        description: "Circle with hole in center",
        gridSize: 5,
        targetPattern: [
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 0, 1, 1],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Filled circle with empty center"
    },
    {
        id: 21,
        name: "Minus Sign",
        description: "Horizontal line",
        gridSize: 3,
        targetPattern: [
            [0, 0, 0],
            [1, 1, 1],
            [0, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ],
        hint: "Simple horizontal line"
    },
    {
        id: 22,
        name: "Plus Sign",
        description: "Cross in center",
        gridSize: 3,
        targetPattern: [
            [0, 1, 0],
            [1, 1, 1],
            [0, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ],
        hint: "Plus sign in center"
    },
    {
        id: 23,
        name: "Double Diamond",
        description: "Two diamonds overlapping",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Large diamond shape"
    },
    {
        id: 24,
        name: "Steps Pattern",
        description: "Staircase going up",
        gridSize: 4,
        targetPattern: [
            [1, 0, 0, 0],
            [1, 1, 0, 0],
            [1, 1, 1, 0],
            [1, 1, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Build stairs from left"
    },
    {
        id: 25,
        name: "Heart Shape",
        description: "Simple heart pattern",
        gridSize: 5,
        targetPattern: [
            [0, 1, 1, 0, 0],
            [1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Shape of a heart"
    },
    {
        id: 26,
        name: "Lightning Bolt",
        description: "Zigzag lightning",
        gridSize: 4,
        targetPattern: [
            [1, 1, 0, 0],
            [0, 1, 1, 0],
            [0, 0, 1, 1],
            [1, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Lightning zigzag pattern"
    },
    {
        id: 27,
        name: "Smiley Face",
        description: "Simple happy face",
        gridSize: 5,
        targetPattern: [
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Round face with eyes"
    },
    {
        id: 28,
        name: "Tree Shape",
        description: "Simple tree",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Tree with trunk"
    },
    {
        id: 29,
        name: "House Shape",
        description: "Simple house",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Roof and walls"
    },
    {
        id: 30,
        name: "Star Points",
        description: "Four-pointed star",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Plus sign with thick center"
    },
    {
        id: 31,
        name: "Maze Path",
        description: "Simple maze solution",
        gridSize: 5,
        targetPattern: [
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1],
            [0, 0, 1, 0, 0],
            [1, 1, 1, 1, 1],
            [1, 0, 1, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Find the path through"
    },
    {
        id: 32,
        name: "Wave Pattern",
        description: "Ocean waves",
        gridSize: 4,
        targetPattern: [
            [1, 1, 0, 0],
            [0, 1, 1, 0],
            [0, 0, 1, 1],
            [1, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Flowing wave pattern"
    },
    {
        id: 33,
        name: "Circuit Board",
        description: "Electronic circuit paths",
        gridSize: 5,
        targetPattern: [
            [1, 1, 0, 1, 1],
            [1, 0, 0, 0, 1],
            [0, 0, 1, 0, 0],
            [1, 0, 0, 0, 1],
            [1, 1, 0, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Connected circuit paths"
    },
    {
        id: 34,
        name: "Flower Petals",
        description: "Four-petal flower",
        gridSize: 5,
        targetPattern: [
            [0, 1, 0, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 0, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 0, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Flower with center and petals"
    },
    {
        id: 35,
        name: "Bridge Structure",
        description: "Arch bridge shape",
        gridSize: 5,
        targetPattern: [
            [1, 0, 0, 0, 1],
            [1, 1, 0, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 0, 1, 1],
            [1, 0, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Arch bridge structure"
    },
    {
        id: 36,
        name: "Snowflake",
        description: "Six-pointed snowflake",
        gridSize: 5,
        targetPattern: [
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Symmetrical snowflake"
    },
    {
        id: 37,
        name: "Puzzle Piece",
        description: "Jigsaw puzzle shape",
        gridSize: 4,
        targetPattern: [
            [1, 1, 0, 0],
            [1, 1, 1, 0],
            [0, 1, 1, 1],
            [0, 0, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        hint: "Interlocking puzzle piece"
    },
    {
        id: 38,
        name: "Atom Model",
        description: "Simple atom structure",
        gridSize: 5,
        targetPattern: [
            [0, 1, 1, 1, 0],
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1],
            [1, 0, 1, 0, 1],
            [0, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Atom with orbits"
    },
    {
        id: 39,
        name: "Butterfly",
        description: "Symmetrical butterfly",
        gridSize: 5,
        targetPattern: [
            [1, 1, 0, 1, 1],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 0, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Butterfly wings"
    },
    {
        id: 40,
        name: "Crown",
        description: "Royal crown shape",
        gridSize: 5,
        targetPattern: [
            [1, 1, 1, 1, 1],
            [1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1],
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Crown with points"
    },
    {
        id: 41,
        name: "Infinity Loop",
        description: "Figure eight pattern",
        gridSize: 5,
        targetPattern: [
            [0, 1, 1, 1, 0],
            [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 0, 0, 1],
            [0, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Infinity symbol"
    },
    {
        id: 42,
        name: "Crystal Formation",
        description: "Growing crystal",
        gridSize: 5,
        targetPattern: [
            [0, 0, 1, 0, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 1, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0]
        ],
        hint: "Crystal growing from center"
    },
    {
        id: 43,
        name: "DNA Helix",
        description: "DNA double helix",
        gridSize: 6,
        targetPattern: [
            [1, 0, 0, 0, 0, 1],
            [0, 1, 0, 0, 1, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 1, 0, 0, 1, 0],
            [1, 0, 0, 0, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "DNA spiral structure"
    },
    {
        id: 44,
        name: "Galaxy Spiral",
        description: "Spiral galaxy",
        gridSize: 6,
        targetPattern: [
            [0, 0, 1, 1, 0, 0],
            [0, 1, 1, 1, 1, 0],
            [1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1],
            [0, 1, 1, 1, 1, 0],
            [0, 0, 1, 1, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Spiral galaxy pattern"
    },
    {
        id: 45,
        name: "Mandala",
        description: "Intricate mandala",
        gridSize: 6,
        targetPattern: [
            [0, 1, 1, 1, 1, 0],
            [1, 1, 0, 0, 1, 1],
            [1, 0, 1, 1, 0, 1],
            [1, 0, 1, 1, 0, 1],
            [1, 1, 0, 0, 1, 1],
            [0, 1, 1, 1, 1, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Symmetrical mandala"
    },
    {
        id: 46,
        name: "Kaleidoscope",
        description: "Kaleidoscope pattern",
        gridSize: 6,
        targetPattern: [
            [1, 1, 0, 0, 1, 1],
            [1, 0, 1, 1, 0, 1],
            [0, 1, 1, 1, 1, 0],
            [0, 1, 1, 1, 1, 0],
            [1, 0, 1, 1, 0, 1],
            [1, 1, 0, 0, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Kaleidoscope symmetry"
    },
    {
        id: 47,
        name: "Quantum Pattern",
        description: "Quantum entanglement",
        gridSize: 6,
        targetPattern: [
            [1, 0, 1, 1, 0, 1],
            [0, 1, 0, 0, 1, 0],
            [1, 0, 1, 1, 0, 1],
            [1, 0, 1, 1, 0, 1],
            [0, 1, 0, 0, 1, 0],
            [1, 0, 1, 1, 0, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Quantum connection pattern"
    },
    {
        id: 48,
        name: "Neural Network",
        description: "Brain neural pathways",
        gridSize: 6,
        targetPattern: [
            [1, 1, 0, 0, 1, 1],
            [1, 0, 1, 1, 0, 1],
            [0, 1, 1, 1, 1, 0],
            [0, 1, 1, 1, 1, 0],
            [1, 0, 1, 1, 0, 1],
            [1, 1, 0, 0, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Neural network connections"
    },
    {
        id: 49,
        name: "Fractal Tree",
        description: "Recursive fractal tree",
        gridSize: 6,
        targetPattern: [
            [0, 0, 0, 0, 0, 1],
            [0, 0, 0, 0, 1, 1],
            [0, 0, 0, 1, 1, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 1, 1, 0, 0, 0],
            [1, 1, 0, 0, 0, 0]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Fractal tree branching"
    },
    {
        id: 50,
        name: "Master Pattern",
        description: "Ultimate challenge - complex symmetry",
        gridSize: 6,
        targetPattern: [
            [1, 1, 1, 1, 1, 1],
            [1, 0, 1, 1, 0, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 0, 1, 1, 0, 1],
            [1, 1, 1, 1, 1, 1]
        ],
        playerPattern: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        hint: "Perfect symmetry with inner void"
    }
];

let gameState: GameState = {
    currentLevel: 0,
    score: 0,
    moves: 0,
    isComplete: false
};

export function renderEducationalGame(): string {
    setTimeout(() => {
        initializeGame();
        setupEventListeners();
    }, 200);

    return `
    <div style="text-align:center;padding-top:16px;max-width:600px;margin:0 auto; position:relative;">
      <span style="font-size:3rem; animation: float 4s ease-in-out infinite;">🧩</span>
      <h1 style="margin:8px 0 4px;">Digital Nutrition Game</h1>
      <p style="color:var(--text-secondary);font-size:0.9rem;">Ethical Game Design for Deep Thinking</p>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;background:linear-gradient(135deg,#f8f9fa,#e9ecef);">
      <h3 style="color:var(--primary);margin-bottom:12px;">🎯 Why This Game Matters</h3>
      <p style="font-size:0.9rem;line-height:1.6;color:#555;margin-bottom:12px;">
        <strong style="color:#e74c3c;">The Problem:</strong> Modern games are destroying children's attention spans with flashing animations and addictive dopamine loops.
      </p>
      <p style="font-size:0.9rem;line-height:1.6;color:#555;margin-bottom:12px;">
        <strong style="color:#27ae60;">Our Solution:</strong> This game uses <strong>slow-paced, deep-thinking mechanics</strong> that build algorithmic thinking and problem-solving skills.
      </p>
      <p style="font-size:0.9rem;line-height:1.6;color:#555;">
        <strong style="color:#3498db;">Educational Benefits:</strong> Pattern recognition, logical reasoning, patience, and focused attention - the antidote to "brain rot" from hyper-casual games.
      </p>
    </div>

    <div class="card" style="margin:16px 0;padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <div>
          <h3 style="margin:0;color:var(--primary);">Level ${gameState.currentLevel + 1}: ${levels[gameState.currentLevel].name}</h3>
          <p style="color:var(--text-secondary);font-size:0.8rem;margin:4px 0;">${levels[gameState.currentLevel].description}</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.2rem;font-weight:bold;color:var(--primary);">Score: ${gameState.score}</div>
          <div style="font-size:0.8rem;color:var(--text-secondary);">Moves: ${gameState.moves}</div>
        </div>
      </div>

      <div style="background:#f0f8ff;padding:12px;border-radius:8px;margin-bottom:16px;">
        <p style="margin:0;color:#1976d2;font-size:0.9rem;">
          💡 <strong>Hint:</strong> ${levels[gameState.currentLevel].hint}
        </p>
      </div>

      <div id="game-grid" style="display:grid;grid-template-columns:repeat(${levels[gameState.currentLevel].gridSize},1fr);gap:8px;margin-bottom:20px;max-width:300px;margin:0 auto 20px;">
        <!-- Grid cells will be generated by JavaScript -->
      </div>

      <div style="display:flex;gap:8px;justify-content:center;">
        <button id="check-solution" class="btn btn-primary">
          ✅ Check Solution
        </button>
        <button id="reset-level" class="btn btn-outline">
          🔄 Reset Level
        </button>
        <button id="show-hint" class="btn btn-outline">
          💡 Show Hint
        </button>
      </div>
    </div>

    <div id="level-complete" style="display:none;">
      <div class="card" style="padding:20px;background:linear-gradient(135deg,#d4edda,#c3e6cb);">
        <h3 style="color:#155724;margin-bottom:12px;">🎉 Level Complete!</h3>
        <p style="margin-bottom:16px;">Excellent work! You've completed this level using ${gameState.moves} moves.</p>
        <div id="next-level-btn" style="display:flex;gap:8px;justify-content:center;">
          <button class="btn btn-success">
            ➡️ Next Level
          </button>
        </div>
      </div>
    </div>

    <div id="game-complete" style="display:none;">
      <div class="card" style="padding:20px;background:linear-gradient(135deg,#fff3cd,#ffeaa7);">
        <h3 style="color:#856404;margin-bottom:12px;">🏆 Game Complete!</h3>
        <p style="margin-bottom:8px;">Congratulations! You've mastered all levels.</p>
        <p style="margin-bottom:16px;"><strong>Final Score:</strong> ${gameState.score} points</p>
        <div style="background:#f8f9fa;padding:12px;border-radius:8px;margin-bottom:16px;">
          <h4 style="color:var(--primary);margin-bottom:8px;">🧠 Skills Developed:</h4>
          <ul style="text-align:left;font-size:0.9rem;color:#555;">
            <li>✅ Pattern Recognition</li>
            <li>✅ Algorithmic Thinking</li>
            <li>✅ Problem Solving</li>
            <li>✅ Patience & Focus</li>
          </ul>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button class="btn btn-primary" onclick="location.hash='home'">
            🏠 Back to Home
          </button>
          <button class="btn btn-outline" onclick="location.reload()">
            🔄 Play Again
          </button>
        </div>
      </div>
    </div>

    <div class="card" style="background:#f8f9fa;border:1px solid #e9ecef;margin-top:16px;">
      <h4 style="color:var(--text-secondary);margin-bottom:8px;">🎮 Game Philosophy</h4>
      <p style="font-size:0.8rem;color:#666;line-height:1.5;margin:0;">
        This game demonstrates <strong>Digital Nutrition</strong> - healthy screen time that builds cognitive skills 
        instead of just providing entertainment. No flashy animations, no addictive loops - just pure, 
        thoughtful problem-solving that strengthens young minds.
      </p>
    </div>

    <div style="display:flex;gap:8px;margin-top:16px;">
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='home'">
        🏠 Home
      </button>
      <button class="btn btn-outline" style="flex:1;" onclick="location.hash='voice-game'">
        🎤 Voice Game
      </button>
    </div>

    <style>
      .grid-cell {
        aspect-ratio: 1;
        background: white;
        border: 2px solid #ddd;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
      }
      
      .grid-cell:hover {
        background: #f0f8ff;
        transform: scale(1.05);
      }
      
      .grid-cell.active {
        background: var(--primary);
        border-color: var(--primary);
        color: white;
      }
      
      .grid-cell.hint {
        background: #fff3cd;
        border-color: #ffc107;
        animation: pulse 2s infinite;
      }
      
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }
      
      .btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
    </style>
  `;
}

function initializeGame() {
    renderGrid();
    updateUI();
}

function renderGrid() {
    const gridContainer = document.getElementById('game-grid');
    if (!gridContainer) return;
    
    const level = levels[gameState.currentLevel];
    gridContainer.innerHTML = '';
    
    for (let row = 0; row < level.gridSize; row++) {
        for (let col = 0; col < level.gridSize; col++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.dataset.row = row.toString();
            cell.dataset.col = col.toString();
            
            if (level.playerPattern[row][col] === 1) {
                cell.classList.add('active');
                cell.innerHTML = '✓';
            }
            
            cell.addEventListener('click', () => toggleCell(row, col));
            gridContainer.appendChild(cell);
        }
    }
}

function toggleCell(row: number, col: number) {
    playClick();
    const level = levels[gameState.currentLevel];
    level.playerPattern[row][col] = level.playerPattern[row][col] === 1 ? 0 : 1;
    gameState.moves++;
    renderGrid();
    updateUI();
}

function checkSolution() {
    const level = levels[gameState.currentLevel];
    let isCorrect = true;
    
    for (let row = 0; row < level.gridSize; row++) {
        for (let col = 0; col < level.gridSize; col++) {
            if (level.playerPattern[row][col] !== level.targetPattern[row][col]) {
                isCorrect = false;
                break;
            }
        }
        if (!isCorrect) break;
    }
    
    if (isCorrect) {
        playCorrect();
        gameState.score += Math.max(100 - gameState.moves * 2, 10);
        gameState.isComplete = true;
        
        if (gameState.currentLevel < levels.length - 1) {
            showLevelComplete();
        } else {
            showGameComplete();
        }
    } else {
        playWrong();
        showMessage("Not quite right! Keep trying.", "error");
    }
}

function resetLevel() {
    playClick();
    const level = levels[gameState.currentLevel];
    level.playerPattern = Array(level.gridSize).fill(null).map(() => Array(level.gridSize).fill(0));
    gameState.moves = 0;
    gameState.isComplete = false;
    renderGrid();
    updateUI();
    hideMessages();
}

function showHint() {
    playClick();
    const level = levels[gameState.currentLevel];
    const cells = document.querySelectorAll('.grid-cell');
    
    // Clear previous hints
    cells.forEach(cell => cell.classList.remove('hint'));
    
    // Show one hint cell
    let hintShown = false;
    for (let row = 0; row < level.gridSize && !hintShown; row++) {
        for (let col = 0; col < level.gridSize && !hintShown; col++) {
            if (level.targetPattern[row][col] === 1 && level.playerPattern[row][col] === 0) {
                const cellIndex = row * level.gridSize + col;
                cells[cellIndex].classList.add('hint');
                hintShown = true;
            }
        }
    }
    
    gameState.score = Math.max(gameState.score - 5, 0);
    updateUI();
}

function showLevelComplete() {
    document.getElementById('level-complete')!.style.display = 'block';
    document.getElementById('game-grid')!.parentElement!.style.display = 'none';
}

function showGameComplete() {
    document.getElementById('game-complete')!.style.display = 'block';
    document.getElementById('game-grid')!.parentElement!.style.display = 'none';
}

function nextLevel() {
    playClick();
    gameState.currentLevel++;
    gameState.moves = 0;
    gameState.isComplete = false;
    
    // Reset player pattern for the new level
    const level = levels[gameState.currentLevel];
    level.playerPattern = Array(level.gridSize).fill(null).map(() => Array(level.gridSize).fill(0));
    
    // Re-render the entire component content
    const container = document.getElementById('page-container');
    if (container) {
        container.innerHTML = renderEducationalGame();
        initializeGame();
        setupEventListeners();
    }
}

function updateUI() {
    // Update score and moves display
    const scoreElements = document.querySelectorAll('[data-score]');
    scoreElements.forEach(el => {
        el.textContent = gameState.score.toString();
    });
}

function showMessage(message: string, type: 'success' | 'error') {
    hideMessages();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `card ${type === 'success' ? 'correct-answer' : 'wrong-answer'}`;
    messageDiv.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000;padding:16px;max-width:300px;';
    messageDiv.innerHTML = `<p style="margin:0;font-weight:bold;">${message}</p>`;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 2000);
}

function hideMessages() {
    const messages = document.querySelectorAll('.correct-answer, .wrong-answer');
    messages.forEach(msg => msg.remove());
}

function setupEventListeners() {
    document.getElementById('check-solution')?.addEventListener('click', checkSolution);
    document.getElementById('reset-level')?.addEventListener('click', resetLevel);
    document.getElementById('show-hint')?.addEventListener('click', showHint);
    
    const nextLevelBtn = document.querySelector('#next-level-btn button');
    if (nextLevelBtn) {
        nextLevelBtn.addEventListener('click', nextLevel);
    }
}
