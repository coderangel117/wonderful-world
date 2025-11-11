import { Logger } from '@core/Logger/logger';

export class GameLoop {
  private _currentTurn = 0;
  private readonly _logger: Logger;

  public constructor() {
    this._logger = new Logger();
    this._currentTurn = 0;
  }

  public start(): void {
    for (let turn = 1; turn <= 3; turn++) {
      this.playTurn(turn);
    }
  }

  public playTurn(turn: number): void {
    this._logger.log('PLaying Turn ' + turn);
    this._currentTurn = turn;
  }
}
