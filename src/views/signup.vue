
<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-slate-100 flex items-center justify-center p-4">

    <div class="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

      <!-- LEFT PANEL -->
      <div class="hidden md:flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 text-white p-10 relative overflow-hidden">

        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-12">
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="5" y="3" width="14" height="15" rx="4" stroke-width="2"/>
                <path d="M8 21l2-3m6 3l-2-3M5 13h14M9 7h.01M15 7h.01" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>

            <div>
              <h1 class="text-3xl font-bold tracking-wide">SCS</h1>
              <p class="text-sm text-indigo-100">Service Control System</p>
            </div>
          </div>

          <h2 class="text-3xl font-bold leading-tight mb-5">
            Manage railway services with ease.
          </h2>

          <p class="text-indigo-100 leading-relaxed">
            Join the SCS platform to access notices, operational
            updates and service information for your assigned line.
          </p>
        </div>

        <!-- Decorative railway illustration -->
        <div class="relative z-10 mt-12">
          <svg viewBox="0 0 400 220" class="w-full opacity-90" fill="none">
            <path d="M0 190L400 190" stroke="white" stroke-opacity=".4" stroke-width="3"/>
            <path d="M0 205L400 205" stroke="white" stroke-opacity=".4" stroke-width="3"/>
            <path d="M30 220L100 190M100 220L170 190M170 220L240 190M240 220L310 190M310 220L380 190"
              stroke="white" stroke-opacity=".3" stroke-width="2"/>
            <rect x="85" y="65" width="230" height="100" rx="25"
              fill="white" fill-opacity=".15" stroke="white" stroke-width="3"/>
            <path d="M115 100Q115 75 140 75H260Q285 75 285 100V120H115V100Z"
              fill="white" fill-opacity=".35"/>
            <path d="M125 130H275" stroke="white" stroke-width="4"/>
            <circle cx="130" cy="165" r="13" fill="#312E81"/>
            <circle cx="270" cy="165" r="13" fill="#312E81"/>
            <path d="M150 75V120M250 75V120" stroke="white" stroke-width="3"/>
            <circle cx="155" cy="95" r="5" fill="white"/>
            <circle cx="245" cy="95" r="5" fill="white"/>
          </svg>
        </div>

        <div class="absolute -bottom-24 -left-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
        <div class="absolute top-20 -right-20 w-60 h-60 bg-purple-300/20 rounded-full blur-3xl"></div>

      </div>

      <!-- RIGHT PANEL -->
      <div class="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">

        <!-- Heading -->
        <div class="text-center mb-8">

          <div class="inline-flex items-center justify-center bg-indigo-100 text-indigo-700 p-3 rounded-2xl mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                d="M12 5v14m-7-7h14"/>
            </svg>
          </div>

          <h2 class="text-3xl font-bold text-slate-800">
            Create an Account
          </h2>

          <p class="text-slate-500 mt-2">
            Register to access the SCS portal
          </p>
        </div>

        <form @submit.prevent="submitSignup" class="space-y-5">

          <!-- EMAIL -->
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">
              Email Address
            </label>

            <div class="relative">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke-width="2"/>
                <path d="m3 7 9 6 9-6" stroke-width="2"/>
              </svg>

              <input
                v-model.trim="form.email"
                type="email"
                placeholder="Enter your email"
                required
                autocomplete="email"
                class="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>
          </div>

          <!-- PASSWORD -->
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">
              Password
            </label>

            <div class="relative">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="4" y="10" width="16" height="11" rx="2" stroke-width="2"/>
                <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke-width="2"/>
              </svg>

              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Create a password"
                required
                minlength="8"
                autocomplete="new-password"
                class="w-full pl-12 pr-12 py-3 border border-slate-300 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />

              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke-width="2"/>
                  <circle cx="12" cy="12" r="3" stroke-width="2"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3.2 3.9M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.3 3.3-.7" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- LINE NUMBER AND USER TYPE -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">
                Line No.
              </label>

              <input
                v-model.trim="form.line_no"
                type="text"
                placeholder="e.g. Line 1"
                required
                class="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">
                User Type
              </label>

              <select
                v-model="form.userType"
                required
                class="w-full px-4 py-3 border border-slate-300 rounded-xl bg-white outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 text-slate-600"
              >
                <option value="" disabled>Select user type</option>
                <option
                  v-for="type in userTypes"
                  :key="type.value"
                  :value="type.value"
                >
                  {{ type.label }}
                </option>
              </select>
            </div>

          </div>

          <!-- ERROR MESSAGE -->
          <div
            v-if="errorMessage"
            class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm"
          >
            {{ errorMessage }}
          </div>

          <!-- SUCCESS MESSAGE -->
          <div
            v-if="successMessage"
            class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm"
          >
            {{ successMessage }}
          </div>

          <!-- SUBMIT BUTTON -->
          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-200 hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            <svg v-if="isSubmitting" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
            </svg>

            {{ isSubmitting ? 'Creating Account...' : 'Create Account' }}
          </button>

        </form>

        <!-- LOGIN LINK -->
        <p class="text-center text-sm text-slate-500 mt-7">
          Already have an account?
          <RouterLink
            to="/login"
            class="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
          >
            Sign In
          </RouterLink>
        </p>

        <p class="text-center text-xs text-slate-400 mt-8">
          SCS · Service Control System
        </p>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()
const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:8000`
const form = ref({
  email: '',
  password: '',
  line_no: '',
  userType: ''
})

const showPassword = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const accessToken = localStorage.getItem('access_token') || ''

// Change these options according to your SCS configuration
const userTypes = [
  { label: 'Viewer', value: 'viewer' },
  { label: 'Operator', value: 'operator' },
  { label: 'Manager', value: 'manager' }
  
]

const submitSignup = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!form.value.email || !form.value.password ||
      !form.value.line_no || !form.value.userType) {
    errorMessage.value = 'Please fill in all fields.'
    return
  }

  isSubmitting.value = true

  try {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        "Authorization": `Bearer ${accessToken}`
      },
      body: JSON.stringify(form.value)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || 'Signup failed.')
    }

    successMessage.value = 'Account created successfully!'

    setTimeout(() => {
      router.push('/metro-home')
    }, 1200)

  } catch (error) {
    errorMessage.value = error.message || 'Something went wrong.'
  } finally {
    isSubmitting.value = false
  }
}
</script>