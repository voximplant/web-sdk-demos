import { Core } from '@voximplant/websdk';
import { CallLoader } from '@voximplant/websdk/modules/call-manager';
import { StreamLoader } from '@voximplant/websdk/modules/stream';

export const core = Core.init({
  logger: {
    prefix: 'VideoCallDemo',
  },
});

core.registerModules([StreamLoader(), CallLoader()]);
