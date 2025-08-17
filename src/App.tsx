import Header from './components/Header'
import frFlag from './img/fr-flag.png'
import spFlag from './img/sp-flag.png'
import jpnFlag from './img/jpn-flag.png'
import type React from 'react'
import { useState } from 'react'
import { GoogleGenAI } from '@google/genai'

const API_KEY_GEMINI = import.meta.env.VITE_GEMINI_API_KEY

const ai = new GoogleGenAI({
  apiKey: API_KEY_GEMINI,
})

const getTranslation = async (lang: string, text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Translate this text: ${text} to ${lang}. Only return the translation and nothing else.`,
    })

    if (typeof response.text !== 'string') {
      throw new Error('Invalid response from API')
    }

    return response.text
  } catch (error) {
    console.error('Error: ', error)
    return ''
  }
}

const App = () => {
  const [text, setText] = useState('')
  const [lang, setLang] = useState('')
  const [translation, setTranslation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const translatedText = await getTranslation(lang, text)
      setTranslation(translatedText)
    } catch (err) {
      setError(String(err))
    } finally {
      setLoading(false)
    }
  }

  const handleLangChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLang(e.target.value)
  }

  const handleReset = () => {
    setText('')
    setLang('')
    setTranslation('')
    setError('')
  }

  return (
    <main>
      <Header />

      <section id="translate">
        <form onSubmit={handleSubmit}>
          <h2>Text to translate 👇</h2>
          <textarea
            id="text-input"
            rows={5}
            placeholder="Enter text to translate..."
            value={text}
            onChange={e => setText(e.target.value)}
            required
          />

          {loading && <p>Translating…</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}

          {translation && !error ? (
            <>
              <h2>Your translation 👇</h2>
              <div className="translation">{translation}</div>
              <button onClick={handleReset}>Start over</button>
            </>
          ) : (
            !loading && (
              <>
                <h2>Select language 👇</h2>
                <label>
                  <input
                    type="radio"
                    name="language"
                    value="fr"
                    checked={lang === 'fr'}
                    onChange={handleLangChange}
                  />
                  <img src={frFlag} alt="french flag" className="flag" />
                  French
                </label>

                <label>
                  <input
                    type="radio"
                    name="language"
                    value="es"
                    checked={lang === 'es'}
                    onChange={handleLangChange}
                  />
                  <img src={spFlag} alt="spanish flag" className="flag" />
                  Spanish
                </label>

                <label>
                  <input
                    type="radio"
                    name="language"
                    value="ja"
                    checked={lang === 'ja'}
                    onChange={handleLangChange}
                    required
                  />
                  <img src={jpnFlag} alt="japanese flag" className="flag" />
                  Japanese
                </label>

                <button type="submit">Translate</button>
              </>
            )
          )}
        </form>
      </section>
    </main>
  )
}

export default App
