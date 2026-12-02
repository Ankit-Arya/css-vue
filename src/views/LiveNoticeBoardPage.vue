<template>
  <div class="min-h-screen flex bg-slate-100">
    <!-- Sidebar -->
    <aside class="w-72 bg-blue-800 text-slate-200 flex flex-col">
      <!-- Brand -->
      <div class="px-6 py-5 border-b border-slate-800">
        <h1 class="text-xl font-semibold text-white">
          CSS Dashboard
        </h1>

      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 py-6">


        <ul class="space-y-1">
          <!-- Execution Control -->
          <RouterLink to="/execution-control" class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white" active-class="bg-slate-800 text-white">
            Trip Chart Status/Control
          </RouterLink>

          <!-- Past Executions -->
          <RouterLink to="/live-notice-board" class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white" active-class="bg-slate-800 text-white">
            Trip Chart/Time Table Archive
          </RouterLink>



          <!-- Download -->
          <RouterLink to="/download-trip-chart" class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white" active-class="bg-slate-800 text-white">
            Download Trip Chart
          </RouterLink>

          <!-- Demo -->
          <RouterLink to="/demo" class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white" active-class="bg-slate-800 text-white">
            Watch Demo
          </RouterLink>
        </ul>
      </nav>


    </aside>


    <!-- Main Content -->
    <main class="flex-1 min-h-screen p-10 bg-slate-200">
      <div class="p-2">


        <div class="max-h-[500px] overflow-y-auto pr-2">
          <ul class="space-y-3">

            <li v-for="notice in liveNotices" :key="notice.id" class="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_220px]
             sm:grid-rows-[auto_1fr]
             gap-x-5 gap-y-3
             border border-slate-200 bg-white rounded-xl
             px-4 py-3 shadow-sm
             hover:shadow-md hover:border-blue-300
             transition-all duration-200">

              <!-- ROW 1: ID, BY, TIME - FULL WIDTH -->
              <div class="sm:col-span-2 min-w-0 flex flex-wrap items-center gap-x-3 gap-y-1
                  text-sm text-slate-700">

                <!-- Execution ID -->
                <div class="flex items-center gap-1 min-w-0">
                  <strong class="text-slate-500">ID:</strong>

                  <span class="truncate font-medium">
                    {{ notice.executionId }}
                  </span>

                  <button @click="copyText(notice.executionId)" class="ml-1 shrink-0 text-blue-600 hover:text-blue-800"
                    :title="copiedId === notice.executionId ? 'Copied!' : 'Copy execution ID'">

                    <svg v-if="copiedId === notice.executionId" xmlns="http://www.w3.org/2000/svg"
                      class="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>

                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor" stroke-width="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                </div>

                <span class="hidden sm:inline text-slate-300">|</span>

                <!-- Initiated By -->
                <div>
                  <strong class="text-slate-500">By:</strong>
                  {{ notice.initiatedBy }}
                </div>

                <span class="hidden sm:inline text-slate-300">|</span>

                <!-- Timestamp -->
                <div>
                  <strong class="text-slate-500">At:</strong>
                  {{ formatTime(notice.timestamp) }}
                </div>

                <!-- Current Status -->
                <button disabled class="px-3 py-1 text-xs font-semibold rounded-lg text-center" :class="{
                  'bg-green-400 text-white': notice.current_status?.toLowerCase() === 'completed',
                  'bg-blue-400 text-white': notice.current_status?.toLowerCase() === 'running',
                  'bg-red-400 text-white': notice.current_status?.toLowerCase() === 'cancelled',
                  'bg-yellow-400 text-white': notice.current_status?.toLowerCase() === 'pending',
                  'bg-red-400 text-white': notice.current_status?.toLowerCase() === 'error'
                }">

                  Current Status: {{ notice.current_status?.toUpperCase() || 'UNKNOWN' }}
                </button>

              </div>


              <!-- ROW 2, COLUMN 1: DETAILS -->
              <div class="sm:col-start-1 sm:row-start-2
                  border-t border-slate-100 pt-3
                  grid grid-cols-2 lg:grid-cols-3
                  gap-x-4 gap-y-3 text-xs text-slate-700">

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    Timetable Type:
                  </strong>
                  {{ notice.timetable_type }}
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    Duty Hours:
                  </strong>
                  {{ notice.duty_hours }} mins
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    Driving Hours:
                  </strong>
                  {{ notice.driving_hours }} mins
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    Single Drive Hours:
                  </strong>
                  {{ notice.continuous_drive }} mins
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    Long Break:
                  </strong>
                  {{ notice.long_break }} mins
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    Short Break:
                  </strong>
                  {{ notice.short_break }} mins
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    RI StepBack Start:
                  </strong>
                  {{ notice.sbc_1_start || 'None' }} hours
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    RI StepBack End:
                  </strong>
                  {{ notice.sbc_1_end || 'None' }} hours
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    DSG StepBack Start:
                  </strong>
                  {{ notice.sbc_2_start || 'None' }} hours
                </div>

                <div>
                  <strong class="block text-slate-500 font-medium mb-0.5">
                    DSG StepBack End:
                  </strong>
                  {{ notice.sbc_2_end || 'None' }} hours
                </div>

              </div>


              <!-- ROW 2, COLUMN 2: BUTTONS -->
              <div class="sm:col-start-2 sm:row-start-2
                flex flex-col justify-center items-stretch
                gap-6 border-t border-slate-100 pt-3
                sm:border-l sm:border-slate-100 sm:pl-4">

                

                <!-- Check Status Button -->
                <button @click="goToStatusPage(notice.executionId)" class="w-full whitespace-nowrap px-3 py-2 text-xs font-semibold rounded-lg
                 bg-yellow-600 text-white
                 hover:bg-yellow-700 active:bg-yellow-800
                 transition-colors">

                  Check Execution Log
                </button>

                <!-- Download Button -->
                <button @click="downloadFile(notice.file_id)" class="w-full whitespace-nowrap px-3 py-2 text-xs font-semibold rounded-lg
                 bg-emerald-600 text-white
                 hover:bg-emerald-700 active:bg-emerald-800
                 transition-colors">

                  Download Time Table Template
                </button>
                
              </div>

            </li>

          </ul>
        </div>


      </div>
    </main>


  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
  
const router = useRouter()
const accessToken = sessionStorage.getItem('access_token') || ''
const liveNotices = ref([])
const copiedId = ref(null)
const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:8000`
const fetchNotices = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/notices`, {
      method: 'GET',
      headers: {
        "Authorization": `Bearer ${accessToken}`
      }
    })
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    liveNotices.value = await res.json()
  } catch (err) {
    console.error('Failed to fetch notices:', err)
  }
}

const copyText = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
    } else {
      // Fallback for insecure contexts
      const textArea = document.createElement('textarea')

      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-9999px'
      textArea.style.top = '0'

      document.body.appendChild(textArea)

      textArea.focus()
      textArea.select()

      const successful = document.execCommand('copy')

      document.body.removeChild(textArea)

      if (!successful) {
        throw new Error('Clipboard copy failed')
      }
    }

    // Show copied indicator
    copiedId.value = text

    setTimeout(() => {
      if (copiedId.value === text) {
        copiedId.value = null
      }
    }, 2000)

  } catch (err) {
    console.error('Clipboard error:', err)
    alert('Unable to copy. Please copy the execution ID manually.')
  }
}


const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).replace(",", " ");
};

const downloadFile = async (fileId) => {
  try {
    const res = await fetch(`${API_BASE_URL}/files/${fileId}`, {
      method: 'GET',
      headers: {
        "Authorization": `Bearer ${accessToken}`
      }
    })
    if (!res.ok) throw new Error('Failed to download file')
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'downloaded_file'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } catch (err) {
    console.error(err)
  }
}

const goToStatusPage = (execution_id) => {
    const id = execution_id.trim()
    if (!id) {
      console.log("No execution id is given")
      return 
    }
    router.push({ name: 'TripChartingStatus', params: { executionId: id } })
  }

onMounted(fetchNotices)
</script>