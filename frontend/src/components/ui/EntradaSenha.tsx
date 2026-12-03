import { useState } from 'react'
import type { ComponentProps } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import styles from './EntradaSenha.module.css'

// Recebe o mesmo que um <input> (inclusive ref e className, para cada tela
// manter o desenho do seu campo); o tipo é decidido pelo botão de olho.
type EntradaSenhaProps = Omit<ComponentProps<'input'>, 'type'>

export default function EntradaSenha(props: EntradaSenhaProps) {
  const [visivel, setVisivel] = useState(false)
  const rotulo = visivel ? 'Ocultar senha' : 'Mostrar senha'
  const Icone = visivel ? EyeOff : Eye

  return (
    <div className={styles.envelope}>
      {/* Visível, o campo vira texto: sem isto o teclado do celular poria
          maiúscula ou corretor na senha. */}
      <input
        {...props}
        type={visivel ? 'text' : 'password'}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
      />
      <button
        type="button"
        className={styles.botao}
        aria-label={rotulo}
        title={rotulo}
        aria-controls={props.id}
        // Tocar no olho não tira o foco do campo nem fecha o teclado.
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setVisivel((atual) => !atual)}
      >
        <Icone size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  )
}
