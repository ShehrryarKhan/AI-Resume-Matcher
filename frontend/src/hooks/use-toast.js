import { useState } from 'react'

export const useToast = () => {
  const toast = ({ title, description, variant }) => {
    // This will act as a fallback until you implement a UI Toast component
    console.log(`[${variant || 'INFO'}] ${title}: ${description}`)
    alert(`${title}\n${description}`)
  }

  return { toast }
}