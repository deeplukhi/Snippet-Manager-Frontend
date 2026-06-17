import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

function getInitials(name: string | null, email: string): string {
  if (name) {
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  }
  return email[0].toUpperCase();
}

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

export function Profile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [settings, setSettings] = useState<EditorSettings>(loadSettings);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setAvatar(user.avatar || '');
    }
  }, [user]);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const updateSetting = <K extends keyof EditorSettings>(key: K, value: EditorSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  const handleSaveSettings = () => {
    localStorage.setItem('editor-settings', JSON.stringify(settings));
    setDirty(false);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleDiscardSettings = () => {
    setSettings(loadSettings());
    setDirty(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      await updateProfile({ name: name.trim() || undefined, avatar: avatar.trim() || undefined });
      setMessage({ type: 'success', text: 'Profile updated successfully' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Failed to update profile' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  const tabs = [
    { id: 'account', label: 'Account', icon: 'person' },
    { id: 'editor', label: 'Editor', icon: 'code_blocks' },
    { id: 'shortcuts', label: 'Shortcuts', icon: 'keyboard_command_key' },
  ];

  const tabIconPaths: Record<string, string> = {
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    code_blocks: 'M11 3h2v18h-2V3zM7 7l-5 5 5 5 1.41-1.41L4.83 12l3.58-3.59L7 7zm10 0l-1.41 1.41L19.17 12l-3.58 3.59L17 17l5-5-5-5z',
    keyboard_command_key: 'M17.5 2C15.57 2 14 3.57 14 5.5c0 .54.12 1.05.34 1.5H9.66c.22-.45.34-.96.34-1.5C10 3.57 8.43 2 6.5 2S3 3.57 3 5.5 4.57 9 6.5 9h.73l-2.93 8.5A2.496 2.496 0 006.5 22c1.93 0 3.5-1.57 3.5-3.5 0-.54-.12-1.05-.34-1.5h4.68c-.22.45-.34.96-.34 1.5 0 1.93 1.57 3.5 3.5 3.5s3.5-1.57 3.5-3.5S19.43 12 17.5 12h-.73l2.93-8.5A2.496 2.496 0 0017.5 2zm0 4c-.83 0-1.5-.67-1.5-1.5S16.67 3 17.5 3 19 3.67 19 4.5 18.33 6 17.5 6zm-11 0C5.67 6 5 5.33 5 4.5S5.67 3 6.5 3 8 3.67 8 4.5 7.33 6 6.5 6zm0 13c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5S7.33 19 6.5 19zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  };

  return (
    <div className="max-w-3xl mx-auto md:ml-6 lg:mx-auto space-y-8 pt-14 pb-18 ml-0 mr-1">
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 text-xs text-body hover:text-ink transition-colors cursor-pointer"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          Back
        </button>
        <h1 className="text-2xl font-semibold tracking-tight text-ink ml-3">Profile</h1>
        <p className="text-sm text-mute mt-1 ml-3">Manage your account and editor preferences</p>
      </div>

      <div className="flex overflow-x-auto border-b border-hairline mb-2 gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-3 md:px-5 py-3 text-xs md:text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-body hover:text-ink hover:border-hairline-strong'
            }`}
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
              <path d={tabIconPaths[tab.icon]} />
            </svg>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'account' && (
        <div className="bg-canvas rounded-lg border border-hairline shadow-level-1 p-6 md:p-8">
          <div className="flex items-center gap-6 mb-8 pb-6 border-b border-hairline">
            <div className="size-16 rounded-full bg-primary/20 flex items-center justify-center text-xl font-semibold text-primary shrink-0 overflow-hidden">
              {user.avatar ? (
                <img src={user.avatar} alt="" className="size-full object-cover" />
              ) : (
                getInitials(user.name, user.email)
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-ink">{user.name || 'Unnamed'}</p>
              <p className="text-xs text-mute">{user.email}</p>
            </div>
          </div>

          {message && (
            <div className={`mb-6 rounded-[8px] p-3 text-xs flex items-start gap-2 ${
              message.type === 'success'
                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}>
              <svg className="size-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                {message.type === 'success' ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                )}
              </svg>
              <span>{message.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="profile-name" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Display Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/50 transition-all font-sans"
                placeholder="Your display name"
              />
            </div>

            <div>
              <label htmlFor="profile-email" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={user.email}
                disabled
                className="w-full h-[40px] bg-canvas-soft text-mute border border-hairline rounded-sm px-3 text-sm font-sans cursor-not-allowed opacity-50"
              />
              <p className="text-[10px] text-mute mt-1.5">Email cannot be changed</p>
            </div>

            <div>
              <label htmlFor="profile-avatar" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Avatar URL
              </label>
              <input
                id="profile-avatar"
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/50 transition-all font-sans placeholder-mute"
                placeholder="https://avatar.vercel.sh/username"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-6 h-[40px] bg-primary text-on-primary hover:opacity-90 transition-all rounded-full text-sm font-medium flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {activeTab === 'editor' && (
        <div className="bg-canvas rounded-lg border border-hairline shadow-level-1 p-6 md:p-8 space-y-8">
          <div>
            <h3 className="text-[12px] font-mono font-medium text-body uppercase tracking-wider mb-3">Interface Theme</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {themes.map((theme) => (
                <button
                  key={theme.name}
                  type="button"
                  onClick={() => updateSetting('theme', theme.name)}
                  className={`cursor-pointer text-left p-4 rounded-lg border transition-colors ${
                    settings.theme === theme.name
                      ? 'border-primary bg-primary/5'
                      : 'border-hairline bg-canvas-soft hover:border-hairline-strong'
                  }`}
                >
                  <div className="h-16 rounded-md bg-canvas-soft-2 border border-hairline mb-3 flex items-center justify-center">
                    <svg className="size-6 text-success" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-ink">{theme.name}</span>
                  {settings.theme === theme.name && (
                    <svg className="size-4 text-success mt-1" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-mono font-medium text-body uppercase tracking-wider mb-3">Font Size (px)</h3>
            <div className="flex gap-2">
              {['12px', '14px', '16px', '18px'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => updateSetting('fontSize', size)}
                  className={`cursor-pointer px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                    settings.fontSize === size
                      ? 'bg-primary text-on-primary'
                      : 'bg-canvas-soft-2 text-body border border-hairline hover:bg-canvas-soft'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-mono font-medium text-body uppercase tracking-wider mb-3">Tab Width</h3>
            <div className="flex gap-2">
              {tabSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => updateSetting('tabWidth', size)}
                  className={`cursor-pointer px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                    settings.tabWidth === size
                      ? 'bg-primary text-on-primary'
                      : 'bg-canvas-soft-2 text-body border border-hairline hover:bg-canvas-soft'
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
                  <span className="text-sm font-medium text-ink">{item.label}</span>
                  <p className="text-[12px] text-mute">{item.desc}</p>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={settings[item.key]}
                    onChange={(e) => updateSetting(item.key, e.target.checked)}
                  />
                  <div className="w-10 h-6 bg-canvas-soft-2 rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-on-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4" />
                </div>
              </label>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-hairline">
            <button
              type="button"
              onClick={handleDiscardSettings}
              className="px-4 h-[40px] bg-transparent border border-hairline text-ink hover:bg-canvas-soft-2 transition-all rounded-full text-sm font-medium cursor-pointer"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={handleSaveSettings}
              className="px-6 h-[40px] bg-primary text-on-primary hover:opacity-90 transition-all rounded-full text-sm font-semibold cursor-pointer"
            >
              Save Configuration
            </button>
            {settingsSaved && (
              <span className="flex items-center gap-1.5 text-xs text-success">
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                Settings saved
              </span>
            )}
            {dirty && !settingsSaved && (
              <span className="text-xs text-warning">Unsaved changes</span>
            )}
          </div>
        </div>
      )}

      {activeTab === 'shortcuts' && (
        <div className="bg-canvas rounded-lg border border-hairline p-6 md:p-8 shadow-level-1">
          <div className="overflow-hidden border border-hairline rounded-sm">
            <div className="grid grid-cols-2 gap-0">
              <div className="px-4 py-2 text-[12px] font-semibold text-mute uppercase tracking-wider border-b border-hairline bg-canvas-soft-2">
                Action
              </div>
              <div className="px-4 py-2 text-[12px] font-semibold text-mute uppercase tracking-wider border-b border-hairline bg-canvas-soft-2">
                Shortcut
              </div>
              {shortcuts.map((item) => (
                <div key={item.action} className="contents">
                  <div className="px-4 py-3 text-sm text-ink border-b border-hairline bg-canvas">{item.action}</div>
                  <div className="px-4 py-3 text-sm text-body font-mono border-b border-hairline bg-canvas">{item.shortcut}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Profile;
