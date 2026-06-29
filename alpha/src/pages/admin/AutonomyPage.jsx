import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { ArrowLeft, Info, Save, Check } from 'lucide-react'
import { Header } from '../../components/ui/Header'
import { Toggle } from '../../components/ui/Toggle'
import { pillarDot } from '../../components/ui/colors'
import { AUTONOMY_RULES } from '../../mock/autonomyRules'

function RuleRow({ rule, onToggle, onThreshold }) {
  return (
    <div className="flex flex-col gap-3 px-6 py-4">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: pillarDot(rule.pillar) }} />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-semibold text-slate-800">{rule.caseType}</span>
            <Chip size="sm" variant="soft" color="default" className="bg-slate-100 text-slate-500">
              {rule.valueBand}
            </Chip>
          </div>
          <p className="mt-0.5 text-[12.5px] text-slate-500">{rule.description}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 pl-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex-1 sm:max-w-56">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Threshold</span>
            <span className="nums">{rule.threshold}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={rule.threshold}
            disabled={!rule.autoApprove}
            onChange={(e) => onThreshold(rule.id, Number(e.target.value))}
            className="mt-1 w-full accent-[#6366f1] disabled:opacity-40"
          />
        </div>
        <div className="flex items-center gap-2 sm:shrink-0">
          <Toggle checked={rule.autoApprove} onToggle={() => onToggle(rule.id)} />
          <span className={`text-[12px] font-medium ${rule.autoApprove ? 'text-indigo-emphasis' : 'text-slate-400'}`}>
            {rule.autoApprove ? 'Auto' : 'Manual'}
          </span>
        </div>
      </div>
    </div>
  )
}

function AutonomyPage() {
  const navigate = useNavigate()
  const [rules, setRules] = useState(AUTONOMY_RULES)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const mutate = (updater) => {
    setRules(updater)
    setDirty(true)
    setSaved(false)
  }

  const toggleRule = (id) => {
    mutate((current) => current.map((r) => (r.id === id ? { ...r, autoApprove: !r.autoApprove } : r)))
  }

  const setThreshold = (id, value) => {
    mutate((current) => current.map((r) => (r.id === id ? { ...r, threshold: value } : r)))
  }

  const save = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setDirty(false)
      setSaved(true)
    }, 600)
  }

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Autonomy Envelope"
        subtitle="Defines which decision types the AI may resolve without a human in the loop."
        actions={(
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
      />

      <Card className="surface-card flex items-start gap-3 bg-[#eef2ff] p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6366f1]" />
        <div>
          <p className="text-[13px] font-medium text-slate-800">What is the Autonomy Envelope?</p>
          <p className="mt-0.5 text-[12.5px] text-slate-500">
            Each rule below defines a case type the AI is allowed to resolve automatically, and the minimum confidence
            threshold required before it does so. Turning a rule off routes every matching case to a human reviewer instead.
          </p>
        </div>
      </Card>

      <Card className="surface-card p-0">
        <div className="flex items-center justify-between px-6 py-5">
          <h3 className="text-[15px] font-semibold text-slate-900">Autonomy Rules</h3>
          {dirty ? (
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="flex items-center gap-1.5 rounded bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save Changes'}
            </button>
          ) : saved ? (
            <Chip size="sm" variant="soft" color="success">
              <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Saved</span>
            </Chip>
          ) : null}
        </div>
        <div className="divide-y divide-[#ececf1] border-t hairline">
          {rules.map((rule) => (
            <RuleRow key={rule.id} rule={rule} onToggle={toggleRule} onThreshold={setThreshold} />
          ))}
        </div>
      </Card>

      <p className="text-[12px] text-slate-400">
        Changes take effect immediately for new decisions once saved, and every change to this envelope is itself
        recorded in the Audit Log.
      </p>
    </div>
  )
}

export default AutonomyPage
