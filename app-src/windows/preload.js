'use strict';

const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('bmDesktop', {
  version: '1.1.1',
  platform: process.platform
});
