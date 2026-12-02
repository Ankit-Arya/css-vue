<template>
  <div class="min-h-screen flex flex-col">
    <!-- Hero / Welcome Section -->
    <header
      class="relative overflow-hidden py-1 px-6 text-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300">
      <!-- Decorative Circles -->
      <div class="absolute -top-8 -left-16 w-64 h-64 bg-blue-400 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-10 -right-20 w-72 h-72 bg-indigo-400 rounded-full opacity-20 blur-3xl animate-pulse">
      </div>

      <div class="relative z-10 max-w-2xl mx-auto">
        <h1 class="text-2xl font-extrabold text-gray-900 mb-2 animate-fadeInUp">
          DMRC Trip Charting Solution
        </h1>
        <p class="text-lg text-gray-800 animate-fadeInUp delay-150">
          Upload timetable and configure stepping back timings
        </p>
      </div>
    </header>

    <!-- Upload + Form Section -->
    <section class="bg-gradient-to-br from-white via-blue-50 to-blue-100 py-4 px-6 ">
      <div class="max-w-1xl mx-auto space-y-3 ">

        <!-- Additional Time Configurations -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <!-- LEFT COLUMN -->
          <div>
            <h2 class="text-2xl font-bold text-blue-800 mb-4">
              ⏱️ Approved Input Parameters (ATO)
            </h2>

            <div class="bg-slate-50 border border-slate-200 rounded-lg p-5">
              <div class="mb-4">
                <h3 class="text-sm font-semibold text-slate-800">
                  Execution Parameters (Backend Controlled)
                </h3>
                <p class="text-xs text-slate-500 mt-1">
                  These values are fixed and applied during execution.
                </p>
              </div>

              <!-- <div class="grid grid-cols-6 gap-x-4 gap-y-1 text-sm">

        <div class="text-slate-600">Duty Hours Max</div>
        <div class="font-medium text-slate-900 text-right">~ 08:30</div>

        <div class="text-slate-600">Running Hours</div>
        <div class="font-medium text-slate-900 text-right">Uncapped</div>

        <div class="text-slate-600">Single Run Max</div>
        <div class="font-medium text-slate-900 text-right">03:00</div>

        <div class="text-slate-600">Short Break</div>
        <div class="font-medium text-slate-900 text-right">30 min</div>

        <div class="text-slate-600">Long Break</div>
        <div class="font-medium text-slate-900 text-right">50 min</div>

      </div> -->
              <div class="grid grid-cols-2 gap-1 text-sm">
                <!-- Pair 1 -->
                <div class="flex justify-between items-center border rounded p-1">
                  <div class="text-slate-600">Duty Hours Max</div>
                  <div class="font-medium text-slate-900 text-right">~ 08:30</div>
                </div>

                <!-- Pair 2 -->
                <div class="flex justify-between items-center border rounded p-1">
                  <div class="text-slate-600">Running Hours</div>
                  <div class="font-medium text-slate-900 text-right">Uncapped</div>
                </div>

                <!-- Pair 3 -->
                <div class="flex justify-between items-center border rounded p-1">
                  <div class="text-slate-600">Single Run Max</div>
                  <div class="font-medium text-slate-900 text-right">02:50</div>
                </div>

                <!-- Pair 4 -->
                <div class="flex justify-between items-center border rounded p-1">
                  <div class="text-slate-600">Short Break</div>
                  <div class="font-medium text-slate-900 text-right">30 min</div>
                </div>

                <!-- Pair 5 -->
                <div class="flex justify-between items-center border rounded p-1">
                  <div class="text-slate-600">Long Break</div>
                  <div class="font-medium text-slate-900 text-right">50 min</div>
                </div>
              </div>




            </div>
          </div>

          <!-- RIGHT COLUMN -->
          <div>
            <h2 class="text-2xl font-bold text-blue-800 mb-2">
              🗓️ Timetable Type
            </h2>

            <p class="text-gray-600 mb-1">
              The results will always be optimized. Choosing the correct timetable type
              helps the system generate the best trip chart.
            </p>

            <div class="flex flex-col gap-1">
              <label
                class="flex items-center gap-2 bg-white border border-blue-300 rounded-md px-4 py-1 shadow-sm hover:bg-blue-100 cursor-pointer transition">
                <input type="radio" value="large" v-model="form.timetableType" />
                <span class="text-blue-800 font-medium">Weekday</span>
              </label>

              <label
                class="flex items-center gap-2 bg-white border border-blue-300 rounded-md px-4 py-1 shadow-sm hover:bg-blue-100 cursor-pointer transition">
                <input type="radio" value="small" v-model="form.timetableType" />
                <span class="text-blue-800 font-medium">
                  Sat/Sun/GH/Holidays/Festivals/Others
                </span>
              </label>
            </div>
          </div>

        </div>

        <!-- <div>
      <label class="font-semibold text-blue-700">Duty Hours</label>
      <input
        type="time"
        v-model="form.dutyHours"
        value="00:00"
        @input="validateHH($event, 'dutyHours')"
        class="p-2 rounded border border-gray-300 w-full focus:ring focus:ring-blue-200"
      />

    </div> -->

        <!-- <div>
      <label class="font-semibold text-blue-700">Running Hours</label>
      <input
            type="time"
            v-model="form.runningHours"
            value="00:00"
            @input="validateHH($event, 'runningHours')"
            class="p-2 rounded border border-gray-300 w-full focus:ring focus:ring-blue-200"
          />
    </div> -->

        <!-- <div>
      <label class="font-semibold text-blue-700">Single Run Max</label>
      <input
            type="time"
            v-model="form.singleRunMax"
            value="00:00"
            @input="validateHH($event, 'singleRunMax')"
            class="p-2 rounded border border-gray-300 w-full focus:ring focus:ring-blue-200"
          />
    </div> -->

        <!-- Minute-only fields -->
        <!-- <div>
      <label class="font-semibold text-blue-700">Break Small (minutes)</label>
      <input type="number" min="0" v-model.number="form.breakSmall"
             class="p-2 rounded border border-gray-300 w-full focus:ring focus:ring-blue-200">
    </div>

    <div>
      <label class="font-semibold text-blue-700">Break Large (minutes)</label>
      <input type="number" min="0" v-model.number="form.breakLarge"
             class="p-2 rounded border border-gray-300 w-full focus:ring focus:ring-blue-200">
    </div> -->

        <!-- </div>
</div> -->
        <!-- 🧭 Timetable Type Selection (NEW UI) -->
        <!-- <div>
          <h2 class="text-2xl font-bold text-blue-800 mb-4">🗓️ Timetable Type</h2>
          <p class="text-gray-600 mb-4">
            The results will always be optimized. Choosing the correct time table type helps the system to use the best settings to generate the trip chart.

          </p>
          <div class="flex flex-wrap gap-4">
            <label
              class="flex items-center gap-2 bg-white border border-blue-300 rounded-md px-4 py-2 shadow-sm hover:bg-blue-100 cursor-pointer transition"
            >
              <input type="radio" value="large" v-model="form.timetableType" />
              <span class="text-blue-800 font-medium">Weekday</span>
            </label>

            <label
              class="flex items-center gap-2 bg-white border border-blue-300 rounded-md px-4 py-2 shadow-sm hover:bg-blue-100 cursor-pointer transition"
            >
              <input type="radio" value="small" v-model="form.timetableType" />
              <span class="text-blue-800 font-medium">Sat/Sun/GH/Holidays/Festivals/Others (TT with less trips)</span>
            </label>
          </div>
        </div>
        
  </div>
</div> -->

        <!-- Stepping Back Configuration -->
        <div>
          <h2 class="text-xl font-bold text-blue-800 mb-2">
            🕒 Stepping Back (Terminal / Intermediate)
          </h2>

          <p class="text-sm text-gray-600 mb-3">
            Configure stepping back timings for SBC1 (DSG) and SBC2 (RI).
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">

            <!-- SBC1 -->
            <div class="bg-white border border-blue-200 rounded-lg p-3 shadow-sm">
              <h3 class="text-xs font-semibold text-blue-800 mb-2">
                SBC1 → RI
              </h3>

              <div class="space-y-2">
                <select v-model="form.sbc1.enabled"
                  class="w-full p-1 text-sm border rounded focus:ring focus:ring-blue-200">
                  <option :value="false">Disabled</option>
                  <option :value="true">Enabled</option>
                </select>
                <div class="grid grid-cols-2 gap-2 text-center text-sm font-semibold text-gray-600">
                  <div>Step-Back Start Time</div>
                  <div>Step-Back End Time</div>
                </div>
                <div class="grid grid-cols-2 gap-2">

                  <!-- SBC1 Start Time -->
                  <div class="flex items-center gap-1">
                    <select v-model="sbc1StartHour" :disabled="!form.sbc1.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="h in hours" :key="h" :value="h">
                        {{ h }}
                      </option>
                    </select>

                    <span class="font-bold">:</span>

                    <select v-model="sbc1StartMinute" :disabled="!form.sbc1.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="m in minutes" :key="m" :value="m">
                        {{ m }}
                      </option>
                    </select>
                  </div>

                  <!-- SBC1 End Time -->
                  <div class="flex items-center gap-1">
                    <select v-model="sbc1EndHour" :disabled="!form.sbc1.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="h in hours" :key="h" :value="h">
                        {{ h }}
                      </option>
                    </select>

                    <span class="font-bold">:</span>

                    <select v-model="sbc1EndMinute" :disabled="!form.sbc1.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="m in minutes" :key="m" :value="m">
                        {{ m }}
                      </option>
                    </select>
                  </div>

                </div>
              </div>
            </div>

            <!-- SBC2 -->
            <div class="bg-white border border-blue-200 rounded-lg p-3 shadow-sm">
              <h3 class="text-xs font-semibold text-blue-800 mb-2">
                SBC2 → DSG
              </h3>

              <div class="space-y-2">
                <select v-model="form.sbc2.enabled"
                  class="w-full p-1 text-sm border rounded focus:ring focus:ring-blue-200">
                  <option :value="false">Disabled</option>
                  <option :value="true">Enabled</option>
                </select>
                <div class="grid grid-cols-2 gap-2 text-center text-sm font-semibold text-gray-600">
                  <div>Step-Back Start Time</div>
                  <div>Step-Back End Time</div>
                </div>
                <div class="grid grid-cols-2 gap-2">

                  <!-- Start Time -->
                  <div class="flex items-center gap-1">
                    <select v-model="startHour" :disabled="!form.sbc2.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="h in hours" :key="h" :value="h">
                        {{ h }}
                      </option>
                    </select>

                    <span class="font-bold">:</span>

                    <select v-model="startMinute" :disabled="!form.sbc2.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="m in minutes" :key="m" :value="m">
                        {{ m }}
                      </option>
                    </select>
                  </div>

                  <!-- End Time -->
                  <div class="flex items-center gap-1">
                    <select v-model="endHour" :disabled="!form.sbc2.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="h in hours" :key="h" :value="h">
                        {{ h }}
                      </option>
                    </select>

                    <span class="font-bold">:</span>

                    <select v-model="endMinute" :disabled="!form.sbc2.enabled"
                      class="w-full p-1.5 text-sm border rounded focus:ring focus:ring-blue-200">
                      <option v-for="m in minutes" :key="m" :value="m">
                        {{ m }}
                      </option>
                    </select>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>



        <!-- File Upload -->
        <!-- <div>
          <h2 class="text-2xl font-bold text-blue-800 mb-2">📁 Upload Time Table</h2>
          <div
            class="border-2 border-dashed border-blue-300 hover:border-blue-500 rounded-lg p-6 text-center cursor-pointer bg-white transition hover:bg-blue-300 py-5"
            @dragover.prevent
            @drop.prevent="handleDrop"
            @click="triggerFileInput"
          >
            <input type="file" ref="fileInput" class="hidden" @change="handleFileUpload" />
            <p class="text-gray-600 text-xl">
              Drag & drop Time Table template file here, or click here to browse
            </p>
            <p v-if="fileName" class="mt-2 text-green-600 font-medium">{{ fileName }} selected</p>
          </div>
        </div> -->
        <!-- Upload & Download Section Wrapper -->
        <div class="grid grid-cols-1 md:grid-cols-1 gap-6">

          <!-- File Upload -->
          <div>
            <h2 class="text-2xl font-bold text-blue-800 mb-2">📁 Upload Time Table <a href="/LINE 1 TEMPLATE.xlsx"
                class="text-orange-600 animate-pulse"><u>in Template format</u></a></h2>
            <div
              class="border-2 border-dashed border-blue-300 hover:border-blue-500 rounded-lg p-6 text-center cursor-pointer bg-white transition hover:bg-blue-100 py-5"
              @dragover.prevent @drop.prevent="handleDrop" @click="triggerFileInput">
              <input type="file" ref="fileInput" class="hidden" @change="handleFileUpload" />

              <p class="text-gray-600 text-xl">
                Drag & drop Time Table template file here, or click to browse
              </p>

              <p v-if="fileName" class="mt-2 text-green-600 font-medium">
                {{ fileName }} selected
              </p>
            </div>
            <div class="mt-4 text-center">
              <button @click="submitSimulation" class="px-12 py-4 rounded-md bg-emerald-600 hover:bg-emerald-700 
                      text-white text-sm font-semibold shadow-sm hover:shadow-md 
                      transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-emerald-300">
                Submit
              </button>
            </div>
          </div>

        </div>


        <!-- Submit Button -->

      </div>
    </section>
  </div>
</template>


<script setup>
import { ref, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const accessToken = sessionStorage.getItem('access_token') || ''
/* ----------------------------------
   Router & Store
---------------------------------- */
const router = useRouter()
const auth = useAuthStore()

/*-----------------------------------
    SBC1 time input helper
------------------------------------*/
// SBC1 Start time
const sbc1StartHour = ref('00')
const sbc1StartMinute = ref('00')

// SBC1 End time
const sbc1EndHour = ref('00')
const sbc1EndMinute = ref('00')

// Update SBC1 start time
watch([sbc1StartHour, sbc1StartMinute], ([hour, minute]) => {
  form.sbc1.start = `${hour}:${minute}`
})

// Update SBC1 end time
watch([sbc1EndHour, sbc1EndMinute], ([hour, minute]) => {
  form.sbc1.end = `${hour}:${minute}`
})

/*-----------------------------------
    SBC2 time input helper
------------------------------------*/
// Start time
const startHour = ref('00')
const startMinute = ref('00')

// End time
const endHour = ref('00')
const endMinute = ref('00')

// Generate hour and minute options
const hours = Array.from({ length: 24 }, (_, i) =>
  String(i).padStart(2, '0')
)

const minutes = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, '0')
)

// Update start time
watch([startHour, startMinute], ([hour, minute]) => {
  form.sbc2.start = `${hour}:${minute}`
})

// Update end time
watch([endHour, endMinute], ([hour, minute]) => {
  form.sbc2.end = `${hour}:${minute}`
})



/* ----------------------------------
   File Upload
---------------------------------- */
const fileInput = ref(null)
const fileObj = ref(null)
const fileName = ref('')

const isValidFile = (file) => {
  return file.name.toLowerCase().endsWith('.xlsx')
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileUpload = (e) => {
  const file = e.target.files?.[0]

  if (file) {
    if (!isValidFile(file)) {
      alert("Only .xlsx files are allowed.")
      e.target.value = ""
      return
    }

    fileObj.value = file
    fileName.value = file.name
  }
}

const handleDrop = (e) => {
  const file = e.dataTransfer.files?.[0]

  if (file) {
    if (!isValidFile(file)) {
      alert("Only .xlsx files are allowed.")
      return
    }

    fileObj.value = file
    fileName.value = file.name
  }
}

/* ----------------------------------
   Form State (MATCHES TEMPLATE)
---------------------------------- */
const form = reactive({
  // Stepping Back (Fixed SBCs)
  sbc1: {
    enabled: false,
    start: '',
    end: '',
  },
  sbc2: {
    enabled: false,
    start: '',
    end: '',
  },

  // Other configuration
  timetableType: 'large',
  // dutyHours: '00:00',
  // runningHours: '00:00',
  singleRunMax: '00:00',
  breakSmall: 0,
  breakLarge: 0,
})

/* ----------------------------------
   Helpers
---------------------------------- */
function generateUUID() {
  if (crypto?.randomUUID) {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/* ----------------------------------
   Submit
---------------------------------- */
const submitSimulation = async () => {
  if (!fileObj.value) {
    alert('Please upload a timetable file')
    return
  }

  const executionId = generateUUID()
  const payload = new FormData()

  payload.append('execution_id', executionId)
  payload.append('file', fileObj.value)
  payload.append('user_id', auth.user?.id || '')
  payload.append('user_name', auth.user?.username || '')
  payload.append('user_email', auth.user?.email || '')

  // 🆕 Stepping Back (Explicit SBCs)
  payload.append(
    'stepping_back',
    JSON.stringify({
      SBC1: form.sbc1,
      SBC2: form.sbc2,
    })
  )

  payload.append('timetable_type', form.timetableType)
  payload.append('duty_hours_total', form.dutyHours)
  payload.append('running_hours', form.runningHours)
  payload.append('single_run_max', form.singleRunMax)
  payload.append('break_small', String(form.breakSmall))
  payload.append('break_large', String(form.breakLarge))

  const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:8000`
  try {
    const res = await fetch(`${API_BASE_URL}/simulate`, {
      method: 'POST',
      body: payload,
      headers: {
        "Authorization": `Bearer ${accessToken}`
      }
    })

    const data = await res.json()
    if (!data.execution_id) {
      const message = data.message

      console.log(message)
      alert(message)
      return
    }

    router.push({
      name: 'TripChartingStatus',
      params: { executionId: data.execution_id },
    })
  } catch (err) {
    console.error(err)
    alert('Failed to submit simulation')
  }
}
</script>
