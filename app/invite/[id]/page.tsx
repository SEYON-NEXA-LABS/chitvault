'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type State = 'loading' | 'invalid' | 'expired' | 'already_member' | 'ready' | 'signin' | 'success' | 'error' | 'check_email'

interface InviteInfo {
  id:        string
  email:     string
  role:      string
  status:    string
  expires_at: string
  firm_name: string
  full_name: string | null
}

export default function InvitePage() {
  const params   = useParams()
  const router   = useRouter()
  const supabase = createClient()
  const inviteId = params.id as string

  const [state,  setState]  = useState<State>('loading')
  const [invite, setInvite] = useState<InviteInfo | null>(null)
  const [form,   setForm]   = useState({ full_name: '', password: '', confirm: '' })
  const [tab,    setTab]    = useState<'signup'|'signin'>('signup')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const doAccept = useCallback(async () => {
    // Use accept_invite RPC — handles firm_id update safely (SECURITY DEFINER bypasses trigger)
    const { error: rpcErr } = await supabase.rpc('accept_invite', { invite_id: inviteId })
    if (rpcErr) {
      setError(rpcErr.message)
      setState('error')
      return
    }
    setState('success')
    setTimeout(() => window.location.replace('/dashboard'), 2000)
  }, [inviteId, supabase])

  useEffect(() => {
    async function check() {
      // Use the get_invite RPC — works for anon users too
      const { data: invData, error: rpcErr } = await supabase
        .rpc('get_invite', { invite_id: inviteId })
        .single()
      const inv = invData as any as InviteInfo

      if (rpcErr || !inv) { setState('invalid'); return }
      if (inv.status === 'accepted') { setState('already_member'); return }
      if (new Date(inv.expires_at) < new Date()) { setState('expired'); return }

      setInvite(inv)
      if (inv.full_name) {
        setForm(f => ({ ...f, full_name: inv.full_name || '' }))
      }

      // Check if already logged in
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: prof } = await supabase
          .from('profiles').select('firm_id').eq('id', user.id).single()
        if (prof?.firm_id) { setState('already_member'); return }
        // Logged in, no firm → auto-accept
        await doAccept()
      } else {
        setState('ready')
      }
    }
    check()
  }, [inviteId, supabase, doAccept])

  async function handleSignUp() {
    setError(''); setLoading(true)
    if (!invite) return
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); setLoading(false); return }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); setLoading(false); return }

    const { data: authData, error: authErr } = await supabase.auth.signUp({
      email: invite.email,
      password: form.password,
      options: { 
        data: { full_name: form.full_name },
        emailRedirectTo: window.location.origin + '/dashboard'
      }
    })
    
    setLoading(false)
    if (authErr) { setError(authErr.message); return }
    if (!authData.user) { setError('Sign up failed.'); return }

    // If confirmation is required, session will be null
    if (!authData.session) {
      localStorage.setItem('pending_invite_id', inviteId)
      setState('check_email')
      return
    }

    await doAccept()
  }

  async function handleSignIn() {
    setError(''); setLoading(true)
    if (!invite) return
    const { error: err } = await supabase.auth.signInWithPassword({
      email: invite.email, password: form.password
    })
    setLoading(false)
    if (err) { setError('Incorrect password.'); return }
    await doAccept()
  }

  const sty = {
    page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: '#F8FBFA' } as React.CSSProperties,
    box:  { width: '100%', maxWidth: 400, background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 14, padding: 20, boxShadow: '0 4px 16px rgba(15,23,42,0.06)' } as React.CSSProperties,
    inp:  { width: '100%', padding: '9px 12px', background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: 8, color: '#0F172A', fontSize: 14, outline: 'none', marginTop: 4 } as React.CSSProperties,
    lbl:  { fontSize: 12, fontWeight: 600 as const, color: '#475569', textTransform: '' as const, letterSpacing: 0.5 },
    btn:  { width: '100%', padding: '11px 0', background: '#107B88', color: '#FFFFFF', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer', marginTop: 16 } as React.CSSProperties,
  }

  // ── State screens ─────────────────────────────────────────
  if (state === 'loading') return <div style={sty.page}><div style={{ color: '#64748B', fontSize: 13 }}>Loading invite...</div></div>

  if (state === 'invalid') return (
    <div style={sty.page}><div style={{ ...sty.box, textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}></div>
      <h2 style={{ color: '#DC2626', marginBottom: 6, fontSize: 18, fontWeight: 700 }}>Invalid Invite</h2>
      <p style={{ color: '#475569', fontSize: 13 }}>This invite link is invalid or has already been used.</p>
    </div></div>
  )

  if (state === 'expired') return (
    <div style={sty.page}><div style={{ ...sty.box, textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}></div>
      <h2 style={{ color: '#DC2626', marginBottom: 6, fontSize: 18, fontWeight: 700 }}>Invite Expired</h2>
      <p style={{ color: '#475569', fontSize: 13 }}>This invite expired. Ask the firm owner to send a new one.</p>
    </div></div>
  )

  if (state === 'already_member') return (
    <div style={sty.page}><div style={{ ...sty.box, textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}></div>
      <h2 style={{ color: '#107B88', marginBottom: 6, fontSize: 18, fontWeight: 700 }}>Already a Member</h2>
      <p style={{ color: '#475569', fontSize: 13 }}>
        You&apos;re already part of a firm.{' '}
        <a href="/dashboard" style={{ color: '#107B88', fontWeight: 700 }}>Go to dashboard →</a>
      </p>
    </div></div>
  )

  if (state === 'success') return (
    <div style={sty.page}><div style={{ ...sty.box, textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}></div>
      <h2 style={{ color: '#059669', marginBottom: 6, fontSize: 18, fontWeight: 700 }}>You&apos;re in!</h2>
      <p style={{ color: '#475569', fontSize: 13 }}>You&apos;ve joined {invite?.firm_name}. Redirecting...</p>
    </div></div>
  )

  if (state === 'check_email') return (
    <div style={sty.page}><div style={{ ...sty.box, textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}></div>
      <h2 style={{ color: '#107B88', marginBottom: 6, fontSize: 18, fontWeight: 700 }}>Check your email</h2>
      <p style={{ color: '#475569', fontSize: 13, lineHeight: 1.5 }}>
        We&apos;ve sent a confirmation link to <strong>{invite?.email}</strong>. 
        <br /><br />
        Please click the link in the email to activate your account. Once confirmed, you will automatically join <strong>{invite?.firm_name}</strong>.
      </p>
      <div style={{ marginTop: 16, borderTop: '1px solid #E2E8F0', paddingTop: 14 }}>
         <a href="/login" style={{ color: '#107B88', fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>Go to login →</a>
      </div>
    </div></div>
  )

  if (state === 'error') return (
    <div style={sty.page}><div style={{ ...sty.box, textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 10 }}></div>
      <h2 style={{ color: '#DC2626', marginBottom: 6, fontSize: 18, fontWeight: 700 }}>Something went wrong</h2>
      <p style={{ color: '#475569', fontSize: 13 }}>{error}</p>
    </div></div>
  )

  // ── Accept form ───────────────────────────────────────────
  return (
    <div style={sty.page}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>
            You&apos;re invited to join
          </h1>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#107B88' }}>{invite?.firm_name}</div>
          <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6, background: '#F0FDF4', border: '1px solid rgba(16,123,136,0.25)', borderRadius: 16, padding: '3px 12px', fontSize: 12, fontWeight: 700, color: '#0C626D' }}>
            {invite?.role === 'owner' ? 'Owner' : 'Staff'} Access
          </div>
        </div>

        <div style={sty.box}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, padding: 4, background: '#F1F5F9', borderRadius: 10, marginBottom: 16 }}>
            {(['signup','signin'] as const).map(t => (
              <button key={t} onClick={() => { setTab(t); setError('') }}
                style={{ flex: 1, padding: '7px 0', borderRadius: 7, border: 'none', fontSize: 13, cursor: 'pointer', fontWeight: tab === t ? 700 : 500, background: tab === t ? '#107B88' : 'transparent', color: tab === t ? '#FFFFFF' : '#475569' }}>
                {t === 'signup' ? 'New Account' : 'I have an account'}
              </button>
            ))}
          </div>

          {error && (
            <div style={{ background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: 8, padding: '8px 12px', fontSize: 13, marginBottom: 14 }}>
              ✗ {error}
            </div>
          )}

          {/* Email — always shown, read-only */}
          <div style={{ marginBottom: 14 }}>
            <label style={sty.lbl}>Email (from invite)</label>
            <input style={{ ...sty.inp, opacity: 0.65 }} value={invite?.email || ''} readOnly />
          </div>

          {tab === 'signup' && (
            <>
              <div style={{ marginBottom: 14 }}>
                <label style={sty.lbl}>Your Name</label>
                <input style={sty.inp} value={form.full_name}
                  onChange={e => setForm(f => ({...f, full_name: e.target.value}))} placeholder="Full name" />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={sty.lbl}>Set Password</label>
                <input style={sty.inp} type="password" value={form.password}
                  onChange={e => setForm(f => ({...f, password: e.target.value}))} placeholder="Min. 6 characters" />
              </div>
              <div>
                <label style={sty.lbl}>Confirm Password</label>
                <input style={sty.inp} type="password" value={form.confirm}
                  onChange={e => setForm(f => ({...f, confirm: e.target.value}))}
                  onKeyDown={e => e.key === 'Enter' && handleSignUp()} />
              </div>
              <button style={{ ...sty.btn, opacity: loading ? 0.7 : 1 }}
                disabled={loading} onClick={handleSignUp}>
                {loading ? 'Creating account...' : 'Create Account & Join'}
              </button>
            </>
          )}

          {tab === 'signin' && (
            <>
              <div>
                <label style={sty.lbl}>Password</label>
                <input style={sty.inp} type="password" value={form.password}
                  onChange={e => setForm(f => ({...f, password: e.target.value}))}
                  onKeyDown={e => e.key === 'Enter' && handleSignIn()} placeholder="Your password" />
              </div>
              <button style={{ ...sty.btn, opacity: loading ? 0.7 : 1 }}
                disabled={loading} onClick={handleSignIn}>
                {loading ? 'Signing in...' : 'Sign In & Join'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
