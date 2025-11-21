import { contextBridge, ipcRenderer } from 'electron'

// Expose protected methods to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  getAppPath: () => ipcRenderer.invoke('get-app-path'),

  // Platform info
  platform: process.platform,

  // Audio permissions (useful for macOS)
  requestMicrophonePermission: async () => {
    // On macOS, we need to handle microphone permissions
    // The actual permission request happens via the Web Audio API
    return true
  },
})

// Type definitions for the exposed API
export interface ElectronAPI {
  getAppPath: () => Promise<string>
  platform: string
  requestMicrophonePermission: () => Promise<boolean>
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
