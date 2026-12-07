import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';

const BOARD_COLUMNS = 22;
const BOARD_ROWS = 16;
const INITIAL_SNAKE = [
    { x: 5, y: 8 },
    { x: 4, y: 8 },
    { x: 3, y: 8 },
];

const DIRECTIONS = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
};

const createFood = (snake) => {
    const occupied = new Set(snake.map(({ x, y }) => `${x},${y}`));
    const available = [];

    for (let y = 0; y < BOARD_ROWS; y += 1) {
        for (let x = 0; x < BOARD_COLUMNS; x += 1) {
            if (!occupied.has(`${x},${y}`)) available.push({ x, y });
        }
    }

    return available.length ? available[Math.floor(Math.random() * available.length)] : null;
};

const createGame = () => ({
    snake: INITIAL_SNAKE.map((segment) => ({ ...segment })),
    food: { x: 15, y: 8 },
    score: 0,
    status: 'ready',
});

const SnakeGame = () => {
    const [game, setGame] = useState(createGame);
    const [bestScore, setBestScore] = useState(() => Number(window.localStorage.getItem('portfolio-snake-best')) || 0);
    const directionRef = useRef(DIRECTIONS.ArrowRight);
    const queuedDirectionRef = useRef(DIRECTIONS.ArrowRight);
    const boardRef = useRef(null);

    useEffect(() => {
        if (game.status !== 'playing') return undefined;

        const timer = window.setInterval(() => {
            setGame((current) => {
                if (current.status !== 'playing') return current;

                const direction = queuedDirectionRef.current;
                directionRef.current = direction;
                const head = {
                    x: current.snake[0].x + direction.x,
                    y: current.snake[0].y + direction.y,
                };
                const ateFood = head.x === current.food?.x && head.y === current.food?.y;
                const collisionBody = ateFood ? current.snake : current.snake.slice(0, -1);
                const hitWall = head.x < 0 || head.x >= BOARD_COLUMNS || head.y < 0 || head.y >= BOARD_ROWS;
                const hitSnake = collisionBody.some((segment) => segment.x === head.x && segment.y === head.y);

                if (hitWall || hitSnake) return { ...current, status: 'over' };

                const snake = [head, ...(ateFood ? current.snake : current.snake.slice(0, -1))];
                if (!ateFood) return { ...current, snake };

                const food = createFood(snake);
                return {
                    ...current,
                    snake,
                    food,
                    score: current.score + 10,
                    status: food ? 'playing' : 'won',
                };
            });
        }, 125);

        return () => window.clearInterval(timer);
    }, [game.status]);

    useEffect(() => {
        if (game.score <= bestScore) return;
        setBestScore(game.score);
        window.localStorage.setItem('portfolio-snake-best', String(game.score));
    }, [game.score, bestScore]);

    const changeDirection = (direction) => {
        const current = directionRef.current;
        if (direction.x + current.x === 0 && direction.y + current.y === 0) return;
        queuedDirectionRef.current = direction;
    };

    const handleKeyDown = (event) => {
        const direction = DIRECTIONS[event.key];
        if (!direction) return;
        event.preventDefault();
        changeDirection(direction);
    };

    const startGame = () => {
        if (game.status === 'paused') {
            setGame((current) => ({ ...current, status: 'playing' }));
        } else {
            directionRef.current = DIRECTIONS.ArrowRight;
            queuedDirectionRef.current = DIRECTIONS.ArrowRight;
            setGame(createGame());
            setGame((current) => ({ ...current, status: 'playing' }));
        }
        boardRef.current?.focus();
    };

    const pauseGame = () => setGame((current) => (
        current.status === 'playing' ? { ...current, status: 'paused' } : current
    ));

    const snakeSegments = new Set(game.snake.map(({ x, y }) => `${x},${y}`));
    const headPosition = `${game.snake[0].x},${game.snake[0].y}`;
    const directionControls = [
        { name: 'up', direction: DIRECTIONS.ArrowUp, icon: <ArrowUp size={16} aria-hidden="true" /> },
        { name: 'left', direction: DIRECTIONS.ArrowLeft, icon: <ArrowLeft size={16} aria-hidden="true" /> },
        { name: 'down', direction: DIRECTIONS.ArrowDown, icon: <ArrowDown size={16} aria-hidden="true" /> },
        { name: 'right', direction: DIRECTIONS.ArrowRight, icon: <ArrowRight size={16} aria-hidden="true" /> },
    ];
    const stateLabel = {
        ready: 'READY',
        playing: 'RUNNING',
        paused: 'PAUSED',
        over: 'GAME OVER',
        won: 'FIELD CLEARED',
    }[game.status];

    return (
        <section id="play" className="snake-section" aria-labelledby="snake-title">
            <div className="snake-layout">
                <div className="snake-intro">
                    <span className="snake-kicker">Interactive // 001</span>
                    <h2 id="snake-title">Snake.exe</h2>
                    <p>Collect the signal. Stay inside the field.</p>
                    <span className="snake-instructions">WASD / ARROWS TO MOVE</span>
                </div>

                <div className="snake-terminal">
                    <div className="snake-hud" aria-live="polite">
                        <span className="snake-status" data-state={game.status}>[{stateLabel}]</span>
                        <span>DATA {String(game.score).padStart(3, '0')}</span>
                        <span>BEST {String(bestScore).padStart(3, '0')}</span>
                    </div>

                    <div
                        ref={boardRef}
                        className="snake-board"
                        role="application"
                        aria-label="Snake game board. Focus this board and use arrow keys or W A S D to move."
                        tabIndex={0}
                        onKeyDown={handleKeyDown}
                    >
                        {Array.from({ length: BOARD_COLUMNS * BOARD_ROWS }, (_, index) => {
                            const x = index % BOARD_COLUMNS;
                            const y = Math.floor(index / BOARD_COLUMNS);
                            const position = `${x},${y}`;
                            const classes = ['snake-cell'];

                            if (position === headPosition) classes.push('snake-cell--head');
                            else if (snakeSegments.has(position)) classes.push('snake-cell--body');
                            if (position === `${game.food?.x},${game.food?.y}`) classes.push('snake-cell--food');

                            return <span key={position} className={classes.join(' ')} />;
                        })}
                    </div>

                    <div className="snake-controls">
                        <div className="snake-command-group">
                            <button className="snake-command" type="button" onClick={startGame}>
                                <Play size={14} aria-hidden="true" />
                                {game.status === 'paused' ? 'RESUME' : 'START / RESET'}
                            </button>
                            <button
                                className="snake-command snake-pause"
                                type="button"
                                onClick={pauseGame}
                                disabled={game.status !== 'playing'}
                                aria-label="Pause game"
                                title="Pause game"
                            >
                                <Pause size={14} aria-hidden="true" />
                            </button>
                            <button
                                className="snake-command snake-reset"
                                type="button"
                                onClick={() => {
                                    directionRef.current = DIRECTIONS.ArrowRight;
                                    queuedDirectionRef.current = DIRECTIONS.ArrowRight;
                                    setGame(createGame());
                                }}
                                aria-label="Reset game"
                                title="Reset game"
                            >
                                <RotateCcw size={14} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="snake-direction-pad" aria-label="Touch controls">
                            {directionControls.map(({ name, direction, icon }) => (
                                <button
                                    key={name}
                                    className="snake-direction"
                                    data-direction={name}
                                    type="button"
                                    aria-label={`Move ${name}`}
                                    onClick={() => changeDirection(direction)}
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SnakeGame;