import Counter from './Counter'

/** "60%" counts up to 60 then shows "%". Values like "24/7" are shown as-is. */
export default function Stat({ value }: { value: string }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(\D*)$/)
  if (!m) return <>{value}</>
  return <Counter value={Number(m[1])} suffix={m[2]} />
}
