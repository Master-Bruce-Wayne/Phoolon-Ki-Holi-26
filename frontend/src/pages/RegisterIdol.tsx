import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import ParticipationPage from './ParticipationPage'
import { festival, messageOrganiser } from '../festival'
export default function RegisterIdol() {
  const [name, setName] = useState('')
  const [idol, setIdol] = useState('')
  return (
    <ParticipationPage
      name="Bring your Laddu Gopal"
      introduction="Planning to bring your idol? Ask the organising team about registration for the upcoming celebration."
      photo={4}
    >
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          window.location.assign(
            messageOrganiser(
              `Radhe Radhe! I’m ${name.trim()}. I would like to register ${idol.trim() || 'my Laddu Gopal'} for Phoolon Ki Holi on ${festival.date} (provisional). Please share the registration details.`,
            ),
          )
        }}
      >
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            pattern=".*\S.*"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Idol’s name <small>(optional)</small>
          <input
            name="idol"
            maxLength={80}
            value={idol}
            onChange={(e) => setIdol(e.target.value)}
          />
        </label>
        <p className="form-note">
          Continue to WhatsApp to review and send your enquiry. The team will
          confirm registration directly.
        </p>
        <button className="button">
          Continue to WhatsApp <FiArrowUpRight />
        </button>
      </form>
    </ParticipationPage>
  )
}
