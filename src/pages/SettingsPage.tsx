import { Switch } from '@radix-ui/react-switch'

export function SettingsPage() {
  return (
    <div className="page-stack">
      <section className="panel-card settings-grid">
        <div className="settings-block">
          <h3>Appearance</h3>
          <div className="selection-grid">
            {['Light', 'Dark', 'System'].map((theme) => (
              <button key={theme} type="button" className="option-card active">
                {theme}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-block">
          <h3>Analysis Preferences</h3>
          <div className="toggle-list">
            {['Include security analysis', 'Include dependency analysis', 'Include test analysis', 'Include documentation analysis'].map((label) => (
              <label key={label} className="toggle-row">
                <span>{label}</span>
                <Switch checked />
              </label>
            ))}
          </div>
        </div>

        <div className="settings-block">
          <h3>AI Preferences</h3>
          <div className="setting-row">
            <label>Analysis depth</label>
            <select defaultValue="Deep">
              <option>Balanced</option>
              <option>Deep</option>
              <option>Rapid</option>
            </select>
          </div>
          <div className="setting-row">
            <label>Response detail</label>
            <select defaultValue="Detailed">
              <option>Detailed</option>
              <option>Concise</option>
              <option>Executive</option>
            </select>
          </div>
        </div>
      </section>
    </div>
  )
}
