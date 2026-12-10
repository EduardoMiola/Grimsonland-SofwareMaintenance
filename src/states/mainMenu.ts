import Phaser from 'phaser';
import { hidePanel, resetHud, showMainMenu, applySettings } from '../ui/interface';

export class MainMenu extends Phaser.State {
  private menuTheme!: Phaser.Sound;
  private background!: Phaser.Image;

  init() {
    this.menuTheme = this.sound.add('menuTheme', 0.3, true);
    this.background = this.game.add.image(512, 768, 'mainmenu');
    this.background.anchor.set(0.5, 1);
    this.background.alpha = 0.8;
  }

  create() {
    this.generateControls();

    this.menuTheme.play();
    applySettings(this.game);
  }

  generateControls() {
    resetHud();
    showMainMenu(this.game, () => this.startGame());
    const pause = document.getElementById('pause-control');
    if (pause) pause.hidden = true;
  }

  startGame() {
    this.game.state.start('Battle');
  }

  shutdown() {
    hidePanel();
    this.menuTheme.stop();
  }
}
