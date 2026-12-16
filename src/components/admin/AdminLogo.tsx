/* eslint-disable @next/next/no-img-element */
/** Logo on the admin login screen (adapts to the admin's light/dark theme). */
export default function AdminLogo() {
  return (
    <>
      <style>{`.zn-logo-dark{display:none}html[data-theme=dark] .zn-logo-light{display:none}html[data-theme=dark] .zn-logo-dark{display:block}`}</style>
      <img className="zn-logo-light" src="/brand/logo-light.png" alt="Zenovant Technologies" style={{ height: 56, width: 'auto' }} />
      <img className="zn-logo-dark" src="/brand/logo-dark.png" alt="Zenovant Technologies" style={{ height: 56, width: 'auto' }} />
    </>
  )
}

/** Small icon in the admin's top bar. */
export function AdminIcon() {
  return <img src="/brand/icon.png" alt="" style={{ height: 28, width: 28 }} />
}
