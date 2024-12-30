


export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
    }

    init(data) {
        this.finalScore = data.score || 0;
    }

    create() {
        const { width, height } = this.scale;

        this.add.text(width / 2, height / 2 - 100, 'Game Over', {
            fontSize: '48px',
            fill: '#f00'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2, `Score Final: ${this.finalScore}`, {
            fontSize: '32px',
            fill: '#fff'
        }).setOrigin(0.5);

        const restartButton = this.add.text(width / 2, height / 2 + 100, 'Rejouer', {
            fontSize: '28px',
            fill: '#0f0',
            backgroundColor: '#333',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5).setInteractive();

        restartButton.on('pointerup', () => {
            this.scene.start('GameScene');
        });
    }

    update() {}


}
