import { defineStore } from 'pinia'

export const useHeaderStore = defineStore('header', () => {
  const mobileMenuOpen = ref(false)

  const navLinks = ref([
    { label: 'Features', href: '#features' },
    { label: 'Games', href: '#games' },
    { label: 'How It Works', href: '#how-it-works' },
  ])

  function toggleMobileMenu() {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  function closeMobileMenu() {
    mobileMenuOpen.value = false
  }

  return {
    mobileMenuOpen,
    navLinks,
    toggleMobileMenu,
    closeMobileMenu,
  }
})
