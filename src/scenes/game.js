
// Import entity factories and Kaboom context
import { makeMotobug } from '../entities/motobug';
import makeRing from '../entities/ring';
import { makeSonic } from '../entities/sonic';
import k from '../kaplayCtx'

// Main game scene function
export default function game() {
    const citySfx = k.play("city", { volume: 0.2, loop: true });
    // Set world gravity
    k.setGravity(3100)

    // Add background pieces for scrolling effect
    const bgPieceWidth = 1920;
    const bgPieces = [
        k.add([
            k.sprite("chemical-bg"),
            k.pos(0, 0),
            k.scale(2),
            k.opacity(0.8),
        ]),
        k.add([
            k.sprite("chemical-bg"),
            k.pos(bgPieceWidth, 0),
            k.scale(2),
            k.opacity(0.8),
        ]),
    ];

    // Add platforms for Sonic to run on
    const platformsWidth = 1280;
    const platforms = [
        k.add([
            k.sprite("platforms"),
            k.pos(0, 450),
            k.scale(4),
        ]),
        k.add([
            k.sprite("platforms"),
            k.pos(platformsWidth * 4, 450),
            k.scale(4),
        ]),
    ];

    let score =0;
    let scoreMultiplier = 0;

    const scoreText = k.add([
        k.text("SCORE: 0",{font: "mania", size: 72}),
        k.pos(20,20),
    ])

    // Game speed controls how fast objects move (difficulty increases over time)
    let gameSpeed = 300;
    k.loop(1, () => {
        gameSpeed += 50;
    });


    // --- Sonic Logic ---
    // Create Sonic and set up controls and events
    const sonic = makeSonic(k.vec2(200, 745))
    sonic.setControls(); // Keyboard/gamepad controls
    sonic.setEvents();   // Animation events


    // Enemy destroying Login
    const destroyEnemy = () => {
    k.play("destroy", { volume: 0.5 });
    k.play("hyper-ring", { volume: 0.5 });
    scoreMultiplier += 1;
    score += 10 * scoreMultiplier;
    scoreText.text = `SCORE: ${score}`;
    if (scoreMultiplier === 1) sonic.ringCollectorUI.text = "+10";
    if (scoreMultiplier > 1) sonic.ringCollectorUI.text = `x${scoreMultiplier}`;
    k.wait(1, () => {
        sonic.ringCollectorUI.text = "";
    });
};

    // Handle collision with enemies
    sonic.onCollide("enemy", (enemy) => {
        if (!sonic.isGrounded() && !sonic.isDashing) {
        destroyEnemy();
        sonic.play("jump");
        sonic.jump();
        k.destroy(enemy);
        return;
    }
    if (sonic.isDashing) {
        destroyEnemy();
        k.destroy(enemy);
        return;
    }
        // Hurt Sonic if hit from side (grounded and not dashing)
        k.play("hurt", { volume: 0.5 });
        k.setData("current-score", score);
        k.go("gameover", citySfx);
    });

    // Handle collision with rings
    sonic.onCollide("ring",(ring)=>{
        k.play("ring", {volume: 0.5});
        k.destroy(ring);
        score++;
        scoreText.text = `SCORE: ${score}`;
        sonic.ringCollectorUI.text ="+1";
        k.wait(1,()=>{
            sonic.ringCollectorUI.text = "";
        });

    });

    // --- Motobug Logic ---
    // Spawns motobug enemies at random intervals
    const spawnMotoBug = () => {
        const motobug = makeMotobug(k.vec2(1950, 773)); // Spawn off-screen right
        motobug.onUpdate(() => {
            // Move motobug left, speed increases with gameSpeed
            if (gameSpeed < 3000) {
                motobug.move(-(gameSpeed + 300), 0);
                return;
            }
            motobug.move(-gameSpeed, 0);
        });

        motobug.onExitScreen(() => {
            // Destroy motobug when it leaves the screen
            if (motobug.pos.x < 0) k.destroy(motobug);
        });

        // Wait random time before spawning next motobug
        const waitTime = k.rand(0.5, 2.5);
        k.wait(waitTime, spawnMotoBug);
    };
    spawnMotoBug();


    // --- Ring Logic ---
    // Spawns collectible rings at random intervals
    const spawnRing = () => {
        const ring = makeRing(k.vec2(1950, 745)); // Spawn off-screen right
        ring.onUpdate(() => {
            // Move ring left with game speed
            ring.move(-gameSpeed, 0);
        });
        ring.onExitScreen(() => {
            // Destroy ring when it leaves the screen
            if (ring.pos.x < 0) k.destroy(ring);
        });

        // Wait random time before spawning next ring
        const waitTime = k.rand(0.5, 3);
        k.wait(waitTime, spawnRing);
    };
    spawnRing();


    // Add invisible ground collider for Sonic and other entities
    k.add([
        k.rect(1920, 300),
        k.opacity(0),
        k.area(),
        k.body({ isStatic: true }),
        k.pos(0, 832),
        "platform"
    ]);


    // --- Main Update Loop ---
    // Handles background and platform scrolling
    k.onUpdate(() => {

        if(sonic.isGrounded()) scoreMultiplier = 0;
        // Scroll background pieces
        if (bgPieces[1].pos.x < 0) {
            bgPieces[0].moveTo(bgPieces[1].pos.x + bgPieceWidth * 2, 0);
            bgPieces.push(bgPieces.shift());
        }

        bgPieces[0].move(-100, 0);
        bgPieces[1].moveTo(bgPieces[0].pos.x + bgPieceWidth * 2, 0);

        // Scroll platforms
        if (platforms[1].pos.x < 0) {
            platforms[0].moveTo(platforms[1].pos.x + platformsWidth * 4, 450);
            platforms.push(platforms.shift());
        }

        platforms[0].move(-gameSpeed, 0);
        platforms[1].moveTo(platforms[0].pos.x + platformsWidth * 4, 450);
    });
}