import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import ParticipationPage from './ParticipationPage'
import { festival, messageOrganiser } from '../festival'
export function Contribution() {
  return (
    <ParticipationPage
      name="Contribute to the festival"
      introduction="Speak with the organising team about supporting the upcoming celebration or volunteering on the day."
      photo={2}
    >
      <a
        className="button"
        href={messageOrganiser(
          'Radhe Radhe! I would like to contribute to Phoolon Ki Holi. How can I help?',
        )}
      >
        Contact the team <FiArrowUpRight />
      </a>
    </ParticipationPage>
  )
}
export function Suggestions() {
  const [message, setMessage] = useState('')
  return (
    <ParticipationPage
      name="Share a suggestion"
      introduction="Have an idea for this year’s gathering? Send it directly to the organising team."
      photo={3}
    >
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          if (message.trim())
            window.location.assign(
              messageOrganiser(
                'My suggestion for Phoolon Ki Holi: ' + message.trim(),
              ),
            )
        }}
      >
        <label>
          Your suggestion
          <textarea
            required
            rows={4}
            maxLength={1600}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button className="button" disabled={!message.trim()}>
          Review in WhatsApp <FiArrowUpRight />
        </button>
      </form>
    </ParticipationPage>
  )
}
export function Stream() {
  return (
    <ParticipationPage
      name="Watch the celebration"
      introduction="The 2027 stream will be announced closer to the festival. Visit the Samiti’s YouTube channel for videos from earlier gatherings."
      photo={1}
    >
      <a className="button" href={festival.youtube}>
        Open YouTube channel <FiArrowUpRight />
      </a>
    </ParticipationPage>
  )
}
