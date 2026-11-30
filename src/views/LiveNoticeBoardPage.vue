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
          <RouterLink
            to="/execution-control"
            class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white"
            active-class="bg-slate-800 text-white"
          >
            Trip Chart Status/Control
          </RouterLink>

          <!-- Past Executions -->
          <RouterLink
            to="/live-notice-board"
            class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white"
            active-class="bg-slate-800 text-white"
          >
            Trip Chart/Time Table Archive
          </RouterLink>



          <!-- Download -->
          <RouterLink
            to="/download-trip-chart"
            class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white"
            active-class="bg-slate-800 text-white"
          >
            Download Trip Chart
          </RouterLink>

          <!-- Demo -->
          <RouterLink
            to="/demo"
            class="flex items-center gap-3 px-3 py-2 rounded-md text-l font-medium
                   text-slate-300 transition
                   hover:bg-slate-800 hover:text-white"
            active-class="bg-slate-800 text-white"
          >
            Watch Demo
          </RouterLink>
        </ul>
      </nav>


    </aside>


    <!-- Main Content -->
    <main class="flex-1 min-h-screen p-10 bg-slate-200">
      <div class="p-2">
        <div class="max-h-[500px] overflow-y-auto pr-2">
          <ul class="space-y-2">
            <li
              v-for="notice in liveNotices"
              :key="notice.id"
              class="grid grid-cols-[1fr_auto] grid-rows-1 items-center
                    border border-blue-600 bg-blue-50 rounded-md
                    px-3 py-2 hover:bg-blue-100 transition"
            >
              <!-- LEFT: SINGLE LINE CONTENT -->
              <div class="text-sm text-slate-800 truncate">
                <strong>ID:</strong> {{ notice.executionId }}
                <button
                  @click="copyText(notice.executionId)"
                  class="ml-1 text-blue-600 hover:text-blue-800"
                  :title="copiedId === notice.executionId ? 'Copied!' : 'Copy execution ID'"
                >
                  <svg
                    v-if="copiedId === notice.executionId"
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-4 h-4 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>

                  <svg
                    v-else
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>
                <span class="mx-2">|</span>

                <strong>By:</strong> {{ notice.initiatedBy }}
                <span class="mx-2">|</span>

                <strong>At:</strong> {{ formatTime(notice.timestamp) }}
              </div>

              <!-- RIGHT: ALIGNED -->

              <!-- Status Button -->

               <button
                disabled
                class="px-3 py-1 text-xs font-semibold rounded-full"
                :class="{
                  'bg-green-100 text-green-700': notice.current_status === 'completed',
                  'bg-blue-100 text-blue-700': notice.current_status === 'RUNNING',
                  'bg-red-100 text-red-700': notice.current_status === 'cancelled',
                  'bg-yellow-100 text-yellow-700': notice.current_status === 'pending'
                }"
              >
                {{ notice.current_status || 'Unknown' }}
              </button>

              <!-- Download Button -->

              <button
                @click="downloadFile(notice.file_id)"
                class="ml-4 whitespace-nowrap
                      inline-flex items-center
                      px-2 py-1 text-xs font-medium rounded
                      bg-emerald-500 text-white
                      hover:bg-emerald-600 transition"
              >
                Download Time Table Template
              </button>
              

              <!-- SECOND ROW: Additional information -->
              <div class="col-start-1 row-start-2 mt-2 grid grid-cols-3 gap-x-4 gap-y-2 text-xs text-slate-700">

                <div>
                  <strong class="text-slate-500">Timetable Type:</strong>
                  {{ notice.timetable_type }}
                </div>

                <div>
                  <strong class="text-slate-500">Duty Hours:</strong>
                  {{ notice.duty_hours }} mins
                </div>

                <div>
                  <strong class="text-slate-500">Driving Hours:</strong>
                  {{ notice.driving_hours }} mins
                </div>

                <div>
                  <strong class="text-slate-500">Single Drive Hours:</strong>
                  {{ notice.continuous_drive }} mins
                </div>

                <div>
                  <strong class="text-slate-500">Long Break:</strong>
                  {{ notice.long_break }} mins
                </div>

                <div>
                  <strong class="text-slate-500">Short Break:</strong>
                  {{ notice.short_break }} mins
                </div>

                <div>
                  <strong class="text-slate-500">RI StepBack Start:</strong>
                  {{ notice.sbc_1_start || 'None'}} hours
                </div>

                <div>
                  <strong class="text-slate-500">RI StepBack End:</strong>
                  {{ notice.sbc_1_end || 'None' }} hours
                </div>

                <div>
                  <strong class="text-slate-500">DSG StepBack Start:</strong>
                  {{ notice.sbc_2_start || 'None' }} hours
                </div>

                <div>
                  <strong class="text-slate-500">DSG StepBack End:</strong>
                  {{ notice.sbc_2_end || 'None' }} hours
                </div>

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
  const accessToken = localStorage.getItem('access_token') || ''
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
    await navigator.clipboard.writeText(text)
    // console.log("Copied:", text)
    copiedId.value = text

    setTimeout(() => {
      if (copiedId.value === text) {
        copiedId.value = null
      }
    }, 2000)
  } catch (err) {
    console.error("Clipboard error:", err)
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
  
  onMounted(fetchNotices)
  </script>
  