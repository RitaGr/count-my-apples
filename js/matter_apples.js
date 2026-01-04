export function createAppleWorld(container, savedBodies = []) {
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

    const apples = [];

    function createApple(x = width / 2, y = 30, angle = 0) {
        const apple = Bodies.circle(x, y, 20, {
            restitution: 0.6,
            frictionAir: 0.02,
            angle,
            render: {
                sprite: {
                    texture: 'images/pixel-apple.png',
                    xScale: 0.15,
                    yScale: 0.15
                }
            }
        });

        apples.push(apple);
        World.add(engine.world, apple);
    }

    savedBodies.forEach(b => createApple(b.x, b.y, b.angle));

    return {
        addApple() {
            createApple();
        },
        serialize() {
            return apples.map(a => ({
                x: a.position.x,
                y: a.position.y,
                angle: a.angle
            }));
        },
        clear() {
            apples.forEach(body => {
                Composite.remove(engine.world, body);
            });
            apples.length = 0;
        }
    };
}
