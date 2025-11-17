import React from 'react'
import './App.css'

const destinations = [
  {
    name: 'Paris, France',
    region: 'Europe',
    attraction: 'Eiffel Tower',
    why: 'I want to admire the iconic architecture, enjoy the cafés, and experience world-class art at the Louvre.'
  },
  {
    name: 'Kyoto, Japan',
    region: 'Asia',
    attraction: 'Kiyomizu-dera & Temples',
    why: 'The historic temples, seasonal beauty, and serene gardens draw me to learn about traditional culture.'
  },
  {
    name: 'Reykjavík, Iceland',
    region: 'Europe',
    attraction: 'Northern Lights & Blue Lagoon',
    why: 'I dream of seeing the Northern Lights and exploring dramatic volcanic landscapes.'
  },
  {
    name: 'Machu Picchu, Peru',
    region: 'South America',
    attraction: 'Incan Citadel',
    why: 'The ancient ruins and mountain trek appeal to my sense of adventure and history.'
  }
];

const goals = [
  'Visit all 7 continents',
  'Try local cuisine in 10 countries',
  'Learn basic phrases in 5 languages'
];

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>My Dream Destinations</h1>
        <p className="tagline">Exploring the World, One Dream at a Time</p>
      </header>

      <section className="about">
        <h2>About My Travel Dreams</h2>
        <p>
          I am passionate about travel because it expands perspectives and connects me to different cultures.
          Exploring new places motivates me to learn, grow, and embrace unfamiliar experiences.
          I love planning trips that combine history, nature, and local food.
        </p>
      </section>

      <section className="destinations">
        <h2>Destinations List</h2>
        {destinations.map((d, idx) => (
          <article key={idx} className="destination-card">
            <h3>{d.name} <span className="region">({d.region})</span></h3>
            <p><strong>Main attraction:</strong> {d.attraction}</p>
            <p>{d.why}</p>
          </article>
        ))}
      </section>

      <section className="goals">
        <h2>Travel Goals</h2>
        <ul>
          {goals.map((g, i) => <li key={i}>{g}</li>)}
        </ul>
      </section>

      <footer className="footer">
        <p>Built with ❤️ using React + Vite</p>
      </footer>
    </div>
  )
}
