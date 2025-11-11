import { PlayCommand } from '@commands/play.command';

const playCommand: PlayCommand = new PlayCommand();

console.log('--------- Wonderful world ---------');
playCommand.execute();
