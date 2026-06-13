import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface EditorSettings {
  theme: string;
  fontSize: string;
  tabWidth: string;
  minimap: boolean;
  lineWrapping: boolean;
}

const DEFAULT_SETTINGS: EditorSettings = {
  theme: 'Proton Syntax',
  fontSize: '14px',
  tabWidth: '2 Spaces',
  minimap: true,
  lineWrapping: false,
};

const themes = [
  { name: 'Proton Syntax' },
  { name: 'One Dark' },
  { name: 'Dracula' },
];

const tabSizes = ['2 Spaces', '4 Spaces', 'Tabs'];

const shortcuts = [
  { action: 'New Snippet', shortcut: '⌘ N' },
  { action: 'Quick Search', shortcut: '⌘ P' },
  { action: 'Toggle Sidebar', shortcut: '⌘ \\' },
  { action: 'Save Changes', shortcut: '⌘ S' },
];

function loadSettings(): EditorSettings {
  try {
    const stored = localStorage.getItem('editor-settings');
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function Settings() {
  const [activeTab, setActiveTab] = useState('account');
  const [saved, setSaved] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [settings, setSettings] = useState<EditorSettings>(loadSettings);

  useEffect(() => {
    const loaded = loadSettings();
    setSettings(loaded);
  }, []);

  const updateSetting = <K extends keyof EditorSettings>(key: K, value: EditorSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  const handleSave = () => {
    localStorage.setItem('editor-settings', JSON.stringify(settings));
    setDirty(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDiscard = () => {
    const loaded = loadSettings();
    setSettings(loaded);
    setDirty(false);
  };

  const tabs = [
    { id: 'account', label: 'Account', icon: 'person' },
    { id: 'editor', label: 'Editor', icon: 'code_blocks' },
    { id: 'sync', label: 'Cloud Sync', icon: 'cloud_sync' },
    { id: 'shortcuts', label: 'Shortcuts', icon: 'keyboard_command_key' },
  ];

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold font-heading text-[#dae2fd]">Settings</h1>
          <p className="text-sm text-[#8d90a0] mt-1">
            Configure your workspace and personalization preferences.
          </p>
        </div>

        <div className="flex border-b border-[#434655]/50 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#2563eb] text-[#b4c5ff]'
                  : 'border-transparent text-[#c3c6d7] hover:text-[#dae2fd] hover:border-[#434655]'
              }`}
            >
              <TabIcon name={tab.icon} />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'account' && (
          <div className="space-y-6 max-w-lg">
            <Input
              label="Display Name"
              placeholder="Your name"
              defaultValue="John Doe"
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="john@example.com"
              defaultValue="john@example.com"
            />

            <div className="bg-[#171f33] border border-[#007d55]/40 rounded-lg p-4 flex items-start gap-3">
              <svg className="size-6 shrink-0 text-[#4edea3] mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 4.67l-1.8 3.64-4.02.59 2.91 2.84-.69 4.01L12 15.6l3.6 1.89-.69-4.01 2.91-2.84-4.02-.59L12 6.67z" />
              </svg>
              <div>
                <h4 className="text-sm font-semibold text-[#dae2fd]">Pro Plan Active</h4>
                <p className="text-xs text-[#8d90a0] mt-0.5">Renews on Sept 14, 2024</p>
                <button
                  type="button"
                  onClick={() => window.open('https://example.com/manage-subscription', '_blank')}
                  className="mt-2 text-xs font-semibold text-[#b4c5ff] hover:text-[#dae2fd] transition-colors cursor-pointer"
                >
                  Manage Subscription
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'editor' && (
          <div className="space-y-8 max-w-2xl">
            <div>
              <h3 className="text-sm font-semibold text-[#c3c6d7] mb-3">Interface Theme</h3>
              <div className="grid grid-cols-3 gap-4">
                {themes.map((theme) => (
                  <button
                    key={theme.name}
                    type="button"
                    onClick={() => updateSetting('theme', theme.name)}
                    className={`cursor-pointer text-left p-4 rounded-lg border transition-colors ${
                      settings.theme === theme.name
                        ? 'border-[#2563eb] bg-[#2563eb]/5'
                        : 'border-[#434655] bg-[#171f33] hover:border-[#434655]/80'
                    }`}
                  >
                    <div className="h-16 rounded-md bg-[#0b1326] border border-[#434655]/30 mb-3 flex items-center justify-center">
                      <svg className="size-6 text-[#4edea3]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-[#dae2fd]">{theme.name}</span>
                    {settings.theme === theme.name && (
                      <svg className="size-4 text-[#4edea3] mt-1" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#c3c6d7] mb-3">Font Size (px)</h3>
              <div className="flex gap-2">
                {['12px', '14px', '16px', '18px'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => updateSetting('fontSize', size)}
                    className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      settings.fontSize === size
                        ? 'bg-[#2563eb] text-white'
                        : 'bg-[#171f33] text-[#c3c6d7] border border-[#434655] hover:bg-[#222a3d]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#c3c6d7] mb-3">Tab Width</h3>
              <div className="flex gap-2">
                {tabSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => updateSetting('tabWidth', size)}
                    className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      settings.tabWidth === size
                        ? 'bg-[#2563eb] text-white'
                        : 'bg-[#171f33] text-[#c3c6d7] border border-[#434655] hover:bg-[#222a3d]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {[
                { key: 'minimap' as const, label: 'Minimap', desc: 'Display a high-level overview of code' },
                { key: 'lineWrapping' as const, label: 'Line Wrapping', desc: 'Wrap long lines to viewport width' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between py-3 cursor-pointer"
                >
                  <div>
                    <span className="text-sm font-medium text-[#dae2fd]">{item.label}</span>
                    <p className="text-xs text-[#8d90a0]">{item.desc}</p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings[item.key]}
                      onChange={(e) => updateSetting(item.key, e.target.checked)}
                    />
                    <div className="w-10 h-6 bg-[#2d3449] rounded-full peer peer-checked:bg-[#2563eb] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4" />
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sync' && (
          <div className="space-y-6 max-w-lg">
            <div className="bg-[#171f33] border border-[#434655] rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="size-8 text-[#c3c6d7]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
                <div>
                  <h4 className="text-sm font-medium text-[#dae2fd]">GitHub Gists</h4>
                  <p className="text-xs text-[#8d90a0]">Sync snippets as Gists automatically</p>
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={() => window.open('https://github.com/settings/tokens', '_blank')}>
                Connect Account
              </Button>
            </div>

            <div className="bg-[#171f33] border border-[#007d55]/40 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="size-8 text-[#4edea3]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                </svg>
                <div>
                  <h4 className="text-sm font-medium text-[#dae2fd]">Dropbox Backup</h4>
                  <p className="text-xs text-[#8d90a0]">Encrypted vault backups every 24h</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#007d55]/20 text-[#4edea3]">Linked</span>
            </div>
          </div>
        )}

        {activeTab === 'shortcuts' && (
          <div className="max-w-lg">
            <div className="bg-[#171f33] border border-[#434655] rounded-lg overflow-hidden">
              <div className="grid grid-cols-2 gap-0">
                <div className="px-4 py-2 text-xs font-semibold text-[#8d90a0] uppercase tracking-wider border-b border-[#434655]/50">Action</div>
                <div className="px-4 py-2 text-xs font-semibold text-[#8d90a0] uppercase tracking-wider border-b border-[#434655]/50">Shortcut</div>
                {shortcuts.map((item) => (
                  <div key={item.action}>
                    <div className="px-4 py-3 text-sm text-[#dae2fd] border-b border-[#434655]/30">{item.action}</div>
                    <div className="px-4 py-3 text-sm text-[#c3c6d7] font-mono border-b border-[#434655]/30">{item.shortcut}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#434655]/50">
          <Button variant="secondary" onClick={handleDiscard}>Discard</Button>
          <Button onClick={handleSave}>Save Configuration</Button>
          {saved && (
            <span className="flex items-center gap-1.5 text-xs text-[#4edea3]">
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              Settings saved successfully
            </span>
          )}
          {dirty && !saved && (
            <span className="text-xs text-[#fbbf24]">Unsaved changes</span>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function TabIcon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    code_blocks: 'M11 3h2v18h-2V3zM7 7l-5 5 5 5 1.41-1.41L4.83 12l3.58-3.59L7 7zm10 0l-1.41 1.41L19.17 12l-3.58 3.59L17 17l5-5-5-5z',
    cloud_sync: 'M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM12 17l-3.5-3.5 1.41-1.41L12 14.17l5.09-5.09 1.41 1.41L12 17z',
    keyboard_command_key: 'M17.5 2C15.57 2 14 3.57 14 5.5c0 .54.12 1.05.34 1.5H9.66c.22-.45.34-.96.34-1.5C10 3.57 8.43 2 6.5 2S3 3.57 3 5.5 4.57 9 6.5 9h.73l-2.93 8.5A2.496 2.496 0 006.5 22c1.93 0 3.5-1.57 3.5-3.5 0-.54-.12-1.05-.34-1.5h4.68c-.22.45-.34.96-.34 1.5 0 1.93 1.57 3.5 3.5 3.5s3.5-1.57 3.5-3.5S19.43 12 17.5 12h-.73l2.93-8.5A2.496 2.496 0 0017.5 2zm0 4c-.83 0-1.5-.67-1.5-1.5S16.67 3 17.5 3 19 3.67 19 4.5 18.33 6 17.5 6zm-11 0C5.67 6 5 5.33 5 4.5S5.67 3 6.5 3 8 3.67 8 4.5 7.33 6 6.5 6zm0 13c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5S7.33 19 6.5 19zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  };

  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
      <path d={icons[name] || icons.person} />
    </svg>
  );
}
