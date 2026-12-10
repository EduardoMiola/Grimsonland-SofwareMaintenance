import Phaser from 'phaser';

export class PreLoading extends Phaser.State {
  preload() {
    this.game.stage.backgroundColor = 0x0e0e0e;
    this.game.load.image('loading', './assets/img/loading.png');
  }
  create() {
    this.game.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
    this.game.scale.pageAlignHorizontally = true;
    this.game.scale.pageAlignVertically = true;
    this.game.scale.refresh();
    this.game.state.start('Loading');
  }
}