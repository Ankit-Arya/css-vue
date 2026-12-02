<template>
  <div class="min-h-screen flex bg-gray-50">
    <!-- Sidebar -->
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
            Trip Chart Execution Control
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
    <main class="flex-1 p-10 bg-white-300 border border-gray-300">
      <RouterLink to="/select-line"
        class="w-full max-w p-24 bg-blue-100 rounded-2xl shadow-xl border-2 border-blue-400 flex flex-col items-center justify-center hover:shadow-2xl transition">
        <!-- Image Icon -->
        <img src="/L5-metro-img.png" alt="Metro Icon" class="w-200 h-60 md:w-200 md:h-200 mb-4 object-contain" />

        <h3 class="text-xl font-bold text-blue-900 text-center animate-pulse">Click Here</h3>
        <h3 class="text-xl font-bold text-blue-900 text-center animate-pulse">To</h3>
        <h3 class="text-2xl font-bold text-blue-900 text-center">
          Generate New Trip Chart
        </h3>
      </RouterLink>
    </main>
  </div>
</template>
