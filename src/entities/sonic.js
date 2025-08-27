import k from '../kaplayCtx'

export function makeSonic(pos) {
    const sonic = k.add([
        k.sprite("sonic", { anim: "run" }),
        k.scale(4),
        k.area(),
        k.anchor("center"),
        k.pos(pos),
        k.body({ jumpForce: 1700 }),

        {
            ringCollectorUI: null,
            isDashing: false,  // New flag to track dash state
            dashSpeed: 400,    // Speed of the dash
            dashDuration: 0.3, // Duration of the dash in seconds
            dashCooldown: 1.0, // Cooldown before next dash
            lastDashTime: 0,
            hasDashedInAir: false,
            setControls() {

                k.onButtonPress("jump", () => {
                    if (this.isGrounded()) {
                        this.play("jump");
                        this.jump();
                        k.play("jump", { volume: 0.5 })
                    }
                })

                k.onButtonPress("dash", () => {
                    const now = k.time();
                    if (now - this.lastDashTime > this.dashCooldown && !this.hasDashedInAir) {  // Fixed: Allow in air if not already dashed
                        this.isDashing = true;
                        this.lastDashTime = now;
                        this.hasDashedInAir = true;  // Set flag to limit to one per jump
                        this.play("dash");
                        k.play("dash", { volume: 0.5 });
                        this.vel.x += this.dashSpeed;
                        this.vel.y = 0;  // Neutralize vertical velocity for horizontal dash
                        k.wait(this.dashDuration, () => {
                            this.isDashing = false;
                            this.vel.x = 0;
                            this.pos.x = 200;  // Snap back to original position
                            this.play("run");
                        });
                    }
                });

            },

            setEvents() {
                this.onGround(() => {
                    this.play("run");
                    this.hasDashedInAir = false;
                })
            },
        }
    ]);

    sonic.ringCollectorUI = sonic.add([
        k.text("", { font: "mania", size: 24 }),
        k.color(255, 255, 0),
        k.anchor("center"),
        k.pos(30, -10),
    ])

    return sonic;
}