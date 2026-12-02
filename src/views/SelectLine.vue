<template>
  <div class="min-h-screen bg-white text-gray-900 flex flex-col items-center justify-start px-4 py-10">
    <!-- Title -->
    <h1 class="text-3xl md:text-4xl font-bold mb-10 text-center">
      🚇 Select a Metro Line to Proceed
    </h1>

    <!-- Grid of Metro Lines -->
    <div class="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <div
        v-for="line in filteredLines"
        :key="line.name"
        @click="!line.locked && goToTripChart(line.path)"
        :class="[
          'group rounded-xl p-6 text-xl font-semibold flex items-center justify-center border-2 transition-all duration-300 shadow-sm',
          line.border,
          {
            'cursor-not-allowed opacity-50': line.locked,
            'cursor-pointer hover:scale-[1.02] hover:shadow-md': !line.locked,
            [line.hover]: !line.locked,
            [line.textHover]: !line.locked,
          }
        ]"
      >
        {{ line.name }}
      </div>
    </div>
    <h1 v-if='filteredLinesOther.length > 0' class="text-3xl md:text-4xl font-bold mb-10 text-center mt-10">
      Other Metro Lines
    </h1>
    <!-- Other Metro Lines Section -->
    <!-- Grid of Metro Lines -->
    <div class="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <div
        v-for="line in filteredLinesOther"
        :key="line.name"
        @click="!line.locked && goToTripChart(line.path)"
        :class="[
          'group rounded-xl p-6 text-xl font-semibold flex items-center justify-center border-2 transition-all duration-300 shadow-sm',
          line.border,
          {
            'cursor-not-allowed opacity-50': line.locked,
            'cursor-pointer hover:scale-[1.02] hover:shadow-md': !line.locked,
            [line.hover]: !line.locked,
            [line.textHover]: !line.locked,
          }
        ]"
      >
        {{ line.name }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'


const router = useRouter()
const accessToken = sessionStorage.getItem('access_token') || ''
const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:8000`
const dmrcl_lines = [
  {
    name: 'Red Line',
    lineKey: 'Red',
    path: 'red',
    border: 'border-red-300',
    hover: 'hover:bg-red-600',
    textHover: 'hover:text-white',
  },
  {
    name: 'Yellow Line',
    lineKey: 'Yellow',
    path: 'yellow',
    border: 'border-yellow-300',
    hover: 'hover:bg-yellow-400',
    textHover: 'hover:text-black',
    locked: true,
  },
  {
    name: 'Blue Line',
    lineKey: 'Blue',
    path: 'blue',
    border: 'border-blue-300',
    hover: 'hover:bg-blue-600',
    textHover: 'hover:text-white',
    // locked: true,
  },
  {
    name: 'Green Line',
    lineKey: 'Green',
    path: 'green',
    border: 'border-green-300',
    hover: 'hover:bg-green-600',
    textHover: 'hover:text-white',
  },
  {
    name: 'Violet Line',
    lineKey: 'Violet',
    path: 'violet',
    border: 'border-purple-300',
    hover: 'hover:bg-purple-600',
    textHover: 'hover:text-white',
  },
  {
    name: 'Pink Line',
    lineKey: 'Pink',
    path: 'pink',
    border: 'border-pink-300',
    hover: 'hover:bg-pink-500',
    textHover: 'hover:text-white',
    // locked: true,
  },
  {
    name: 'Magenta Line',
    lineKey: 'Magenta',
    path: 'magenta',
    border: 'border-purple-300',
    hover: 'hover:bg-purple-600',
    textHover: 'hover:text-white',
    locked: true,
  },
  {
    name: 'Grey Line',
    lineKey: 'Grey',
    path: 'grey',
    border: 'border-gray-300',
    hover: 'hover:bg-gray-600',
    textHover: 'hover:text-white',
  },
  {
    name: 'Orange Line',
    lineKey: 'Orange',
    path: 'orange',
    border: 'border-orange-300',
    hover: 'hover:bg-orange-500',
    textHover: 'hover:text-black',
    locked: true,
  },
]

const other_lines = [
  {
    name: 'Aqua Line',
    lineKey: 'Aqua',
    path: 'aqua',
    border: 'border-cyan-300',
    hover: 'hover:bg-cyan-500',
    textHover: 'hover:text-black',
    locked: true,
  },
  {
    name: 'RGML',
    lineKey: 'RGML',
    path: 'rgml',
    border: 'border-red-300',
    hover: 'hover:bg-red-600',
    textHover: 'hover:text-white',
    locked: true,
  },
  {
    name: 'Chennai MRCL',
    lineKey: 'Chennai MRCL',
    path: 'chennai-mrcl',
    border: 'border-red-300',
    hover: 'hover:bg-red-600',
    textHover: 'hover:text-white',
    locked: true,
  },
]

const availableLines = ref([])
const filteredLines = ref([])
const filteredLinesOther = ref([])

const fetchLines = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/lines`, {
      method: 'GET',
      headers: {
        "Authorization": `Bearer ${accessToken}`
      }
    })
    const lines = await response.json()

    availableLines.value = lines

    const availableSet = new Set(
      lines.map(line => line.toLowerCase())
    )

    filteredLines.value = dmrcl_lines.filter(line =>
      availableSet.has(line.lineKey.toLowerCase())
    )
    filteredLinesOther.value = other_lines.filter(line =>
      availableSet.has(line.lineKey.toLowerCase())
    )

  } catch (error) {
    console.error('Error fetching lines:', error)
  }
}

onMounted(fetchLines)


function goToTripChart(linePath) {
  router.push(`/trip-charting-${linePath}`)
}
</script>
