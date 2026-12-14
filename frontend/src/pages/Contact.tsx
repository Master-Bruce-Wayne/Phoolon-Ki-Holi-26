import { FiArrowUpRight, FiPhone } from 'react-icons/fi'
import ParticipationPage from './ParticipationPage'
import { festival, team } from '../festival'
export default function Contact() {
  return (
    <ParticipationPage
      name="Meet the organisers"
      introduction="For questions about attending, bringing your Laddu Gopal or helping with the celebration, get in touch with Mohalla Samiti Yuvak Vrind."
      photo={2}
    >
      <ul className="people">
        {team.map((p) => (
          <li key={p.phone}>
            <strong>{p.name}</strong>
            <a href={'tel:+' + p.phone}>
              <FiPhone /> +91 {p.phone.slice(2, 7)} {p.phone.slice(7)}
            </a>
          </li>
        ))}
      </ul>
      <a className="text-link" href={festival.community}>
        Join the festival WhatsApp group <FiArrowUpRight />
      </a>
    </ParticipationPage>
  )
}
