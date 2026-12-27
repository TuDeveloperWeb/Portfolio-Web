import { onMounted, onBeforeUnmount, ref } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'

interface TypewriterOptions {
  typeSpeed?: number
  eraseSpeed?: number
  hold?: number
  startDelay?: number
}

export function useTypewriter(words: string[], opts: TypewriterOptions = {}) {
  const { typeSpeed = 85, eraseSpeed = 40, hold = 1700, startDelay = 2200 } = opts
  const reduce = usePreferredReducedMotion()
  const text = ref(words[0] ?? '')

  let timer: ReturnType<typeof setTimeout> | undefined
  let wordIndex = 0
  let charIndex = text.value.length
  let erasing = true

  const tick = () => {
    const word = words[wordIndex]
    charIndex += erasing ? -1 : 1
    text.value = word.slice(0, charIndex)

    let delay = erasing ? eraseSpeed : typeSpeed
    if (!erasing && charIndex === word.length) {
      erasing = true
      delay = hold
    } else if (erasing && charIndex === 0) {
      erasing = false
      wordIndex = (wordIndex + 1) % words.length
      delay = 350
    }
    timer = setTimeout(tick, delay)
  }

  onMounted(() => {
    if (reduce.value !== 'reduce' && words.length > 1) {
      timer = setTimeout(tick, startDelay)
    }
  })
  onBeforeUnmount(() => clearTimeout(timer))

  return { text }
}