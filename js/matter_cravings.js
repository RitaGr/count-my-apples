export function createCravingWorld(container, savedBodies = []) {
    const { Engine, Render, World, Bodies, Mouse, MouseConstraint, Composite } = Matter;

    const engine = Engine.create();
    const width = container.clientWidth;
    const height = container.clientHeight;

    const render = Render.create({
        element: container,
        engine,
        options: { width, height, background: '#F7F5FB', wireframes: false }
    });

    const walls = [
        Bodies.rectangle(width / 2, height + 20, width, 40, { isStatic: true }),
        Bodies.rectangle(-20, height / 2, 40, height, { isStatic: true }),
        Bodies.rectangle(width + 20, height / 2, 40, height, { isStatic: true })
    ];

    World.add(engine.world, walls);

    const mouse = Mouse.create(render.canvas);
    World.add(engine.world, MouseConstraint.create(engine, { mouse }));

    Engine.run(engine);
    Render.run(render);

    const cravings = [];

    function createCraving(x = width / 2, y = 30, angle = 0) {
        const cig = Bodies.rectangle(x, y, 40, 10, {
            restitution: 0.4,
            frictionAir: 0.03,
            angle,
            render: {
                sprite: {
                    texture: 'images/pixel-cigarette.png',
                    xScale: 0.15,
                    yScale: 0.15
                }
            }
        });

        cravings.push(cig);
        World.add(engine.world, cig);
    }

    savedBodies.forEach(b => createCraving(b.x, b.y, b.angle));

    return {
        addCraving() {
            createCraving();
        },
        serialize() {
            return cravings.map(c => ({
                x: c.position.x,
                y: c.position.y,
                angle: c.angle
            }));
        },
        clear() {
            cravings.forEach(body => {
                Composite.remove(engine.world, body);
            });
            cravings.length = 0;
        }
    };
}
